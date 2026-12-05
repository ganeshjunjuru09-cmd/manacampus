'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Session } from '@supabase/supabase-js';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

export type AuthStatus =
  | 'logged-out'
  | 'otp-verified'
  | 'role-pending'
  | 'profile-incomplete'
  | 'profile-complete';

export type UserRole = 'student' | 'volunteer' | 'both';
export type OnboardingAnswers = Record<string, string[]>;

export interface UserProfile {
  fullName: string;
  email: string;
  location: string;
  city: string;
  state: string;
  bio: string;
  preferredLanguage: 'en' | 'te' | 'hi';
  photoUrl?: string;
  role: UserRole;
  education?: string;
  college?: string;
  course?: string;
  skills?: string[];
  volunteerInterests?: string[];
  availability?: string;
  dateOfBirth?: string;
  gender?: string;
  username?: string;
  userId?: string;
  onboardingAnswers?: OnboardingAnswers;
  onboardingStep?: number;
  onboardingCompleted?: boolean;
}

export interface AuthState {
  status: AuthStatus;
  mobileNumber: string | null;
  mobileVerified: boolean;
  emailVerified: boolean;
  profile: UserProfile | null;
}

interface AuthContextValue {
  state: AuthState;
  // True once startup session restoration has finished. Protected UI must
  // wait for this before deciding to show a login screen, otherwise a
  // signed-in user is briefly treated as logged out on every refresh.
  authReady: boolean;
  pendingMobile: string | null;
  sendOtp: (mobile: string) => Promise<void>;
  verifyOtp: (code: string) => Promise<boolean>;
  signInWithGoogle: () => Promise<void>;
  demoLogin: (mobile: string) => Promise<boolean>;
  changeMobile: () => void;
  setRole: (role: UserRole) => void;
  completeProfile: (profile: UserProfile) => void;
  saveOnboarding: (answers: OnboardingAnswers, step: number, completed?: boolean) => Promise<boolean>;
  verifyEmail: () => void;
  logout: () => void;
  requireAuth: () => boolean;
  authGateOpen: boolean;
  setAuthGateOpen: (open: boolean) => void;
}

const STORAGE_KEY = 'lokasathi-auth';

const defaultState: AuthState = {
  status: 'logged-out',
  mobileNumber: null,
  mobileVerified: false,
  emailVerified: false,
  profile: null,
};

const AuthContext = createContext<AuthContextValue | null>(null);

function parseOnboardingAnswers(value: unknown): OnboardingAnswers {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};

  return Object.fromEntries(
    Object.entries(value).filter(
      ([, answer]) => Array.isArray(answer) && answer.every((item) => typeof item === 'string')
    ) as [string, string[]][]
  );
}

function profileFromRow(row: Record<string, unknown>): UserProfile {
  return {
    fullName: (row.full_name as string) ?? '',
    email: (row.email as string) ?? '',
    location: ((row.city as string) ?? '') + ', ' + ((row.state as string) ?? ''),
    city: (row.city as string) ?? '',
    state: (row.state as string) ?? '',
    bio: (row.bio as string) ?? '',
    preferredLanguage: ((row.preferred_language as 'en' | 'te' | 'hi') ?? 'en'),
    photoUrl: (row.photo_url as string) ?? undefined,
    role: ((row.role as UserRole) ?? 'student'),
    education: (row.education as string) ?? undefined,
    college: (row.college as string) ?? undefined,
    course: (row.course as string) ?? undefined,
    skills: (row.skills as string[]) ?? undefined,
    volunteerInterests: (row.volunteer_interests as string[]) ?? undefined,
    availability: (row.availability as string) ?? undefined,
    dateOfBirth: (row.date_of_birth as string) ?? undefined,
    gender: (row.gender as string) ?? undefined,
    userId: (row.user_id as string) ?? undefined,
    onboardingAnswers: parseOnboardingAnswers(row.onboarding_answers),
    onboardingStep: typeof row.onboarding_step === 'number' ? row.onboarding_step : 0,
    onboardingCompleted: row.onboarding_completed === true,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(defaultState);
  const [authReady, setAuthReady] = useState(false);
  const [pendingMobile, setPendingMobile] = useState<string | null>(null);
  const [authGateOpen, setAuthGateOpen] = useState(false);

  const persist = useCallback((next: AuthState) => {
    setState(next);
    try {
      // localStorage (not sessionStorage) so login survives refreshes and
      // browser restarts. Cleared only by an explicit logout.
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }, []);

  const clearPersisted = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  // Startup session restoration. Two sources, checked in order:
  // 1. The persisted OTP-auth cache (durable across restarts).
  // 2. A real Supabase session (Google OAuth). The client auto-refreshes its
  //    tokens, so getSession returns a live session after a refresh.
  // The app stays in its loading state until both checks finish, so a
  // signed-in user never sees the login screen flash.
  useEffect(() => {
    let cancelled = false;

    const readCache = (): AuthState | null => {
      try {
        const localRaw = localStorage.getItem(STORAGE_KEY);
        if (localRaw) return JSON.parse(localRaw) as AuthState;
        // Migrate any older session-scoped cache so existing users keep
        // their login across this update.
        const sessionRaw = sessionStorage.getItem(STORAGE_KEY);
        if (sessionRaw) return JSON.parse(sessionRaw) as AuthState;
      } catch {
        // ignore parse errors
      }
      return null;
    };

    const applySession = async (session: Session | null) => {
      if (cancelled) return;
      if (session) {
        const mobileFromMeta =
          (session.user.user_metadata?.mobile as string | undefined) ??
          (session.user.user_metadata?.identifier as string | undefined) ??
          (session.user.phone ? session.user.phone.replace(/^\+91/, '') : undefined) ??
          null;

        // The profile row is fetched through the server route: direct browser
        // reads of the profile table are not available to the anon role for
        // OTP-based identities, and the route already scopes by mobile.
        let profileRow: Record<string, unknown> | null = null;
        if (mobileFromMeta) {
          try {
            const res = await fetch(`/api/profile?mobile=${encodeURIComponent(mobileFromMeta)}`);
            if (res.ok) {
              const data = await res.json();
              if (data?.profile) profileRow = data.profile as Record<string, unknown>;
            }
          } catch {
            // network failure — fall through to cache below
          }
        }

        if (cancelled) return;
        if (profileRow) {
          setState({
            status: 'profile-complete',
            mobileNumber: mobileFromMeta,
            mobileVerified: true,
            emailVerified: Boolean(session.user.email ?? (profileData.email as string | null)),
            profile: profileFromRow(profileData as Record<string, unknown>),
          });
          setAuthReady(true);
          return;
        }
      }
      // No live Supabase session — fall back to the persisted OTP cache.
      const cached = readCache();
      if (cached && cached.status !== 'logged-out') {
        setState(cached);
      }
      setAuthReady(true);
    };

    getSupabaseBrowserClient()
      .auth.getSession()
      .then(({ data }) => applySession(data.session))
      .catch(() => {
        if (cancelled) return;
        const cached = readCache();
        if (cached && cached.status !== 'logged-out') setState(cached);
        setAuthReady(true);
      });

    // Keep in sync for the rest of the tab's life: a Supabase sign-out (or a
    // session revoked server-side) drops the app back to logged-out and
    // clears the cache.
    const { data: listener } = getSupabaseBrowserClient().auth.onAuthStateChange((event, session) => {
      if (cancelled) return;
      if (event === 'SIGNED_OUT' || (event !== 'INITIAL_SESSION' && !session)) {
        setState(defaultState);
        clearPersisted();
      }
    });

    return () => {
      cancelled = true;
      listener.subscription.unsubscribe();
    };
  }, [clearPersisted]);

  const sendOtp = useCallback(
    async (mobile: string) => {
      setPendingMobile(mobile);
      try {
        const res = await fetch('/api/auth/send-otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ identifier: mobile }),
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error ?? 'Failed to send OTP');
        }

        const data = await res.json();
        if (!data.success) {
          throw new Error(data.error ?? 'Failed to send OTP');
        }

        if (data.code) {
          sessionStorage.setItem('lokasathi-demo-otp', data.code);
        }
      } catch (err) {
        throw err instanceof Error ? err : new Error('Failed to send OTP');
      }
    },
    []
  );

  const verifyOtp = useCallback(
    async (code: string) => {
      if (!pendingMobile) return false;
      if (!/^\d{6}$/.test(code)) return false;

      try {
        const res = await fetch('/api/auth/verify-otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ identifier: pendingMobile, code }),
        });

        if (!res.ok) return false;

        const data = await res.json();
        if (!data.success) return false;

        const profile = data.profile ? profileFromRow(data.profile as Record<string, unknown>) : null;

        persist({
          ...defaultState,
          status: profile ? 'profile-complete' : 'otp-verified',
          mobileNumber: pendingMobile,
          mobileVerified: true,
          emailVerified: profile?.email ? Boolean(profile.email) : false,
          profile,
        });
        return true;
      } catch {
        return false;
      }
    },
    [pendingMobile, persist]
  );

  const demoLogin = useCallback(
    async (mobile: string) => {
      const demoNumbers = ['9999999999', '9999999998', '9999999997'];
      if (!demoNumbers.includes(mobile)) return false;

      const next: AuthState = {
        ...defaultState,
        status: 'otp-verified',
        mobileNumber: mobile,
        mobileVerified: true,
        emailVerified: false,
        profile: null,
      };
      persist(next);
      return true;
    },
    [persist]
  );

  const signInWithGoogle = useCallback(async () => {
    const supabase = getSupabaseBrowserClient();
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: typeof window !== 'undefined' ? `${window.location.origin}/home` : undefined,
      },
    });
  }, []);

  const changeMobile = useCallback(() => {
    setPendingMobile(null);
  }, []);

  const setRole = useCallback(
    (role: UserRole) => {
      const next: AuthState = {
        ...state,
        status: 'role-pending',
        profile: state.profile
          ? { ...state.profile, role }
          : {
              fullName: '',
              email: '',
              location: '',
              city: '',
              state: '',
              bio: '',
              preferredLanguage: 'en',
              role,
            },
      };
      persist(next);
    },
    [state, persist]
  );

  const completeProfile = useCallback(
    (profile: UserProfile) => {
      const userId = profile.userId || `LS${Date.now().toString(36).toUpperCase().slice(-6)}`;
      const next: AuthState = {
        ...state,
        status: 'profile-complete',
        profile: { ...profile, userId },
      };
      persist(next);

      fetch('/api/profile/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: userId,
          mobile: state.mobileNumber,
          email: profile.email || null,
          full_name: profile.fullName,
          photo_url: profile.photoUrl || null,
          role: profile.role,
          provider: 'otp',
          education: profile.education || null,
          college: profile.college || null,
          course: profile.course || null,
          skills: profile.skills || null,
          volunteer_interests: profile.volunteerInterests || null,
          availability: profile.availability || null,
          date_of_birth: profile.dateOfBirth || null,
          gender: profile.gender || null,
          preferred_language: profile.preferredLanguage,
          city: profile.city || null,
          state: profile.state || null,
          bio: profile.bio || null,
        }),
      }).then((res) => {
        if (!res.ok) {
          import('sonner').then(({ toast }) => toast.error('Failed to save profile to server'));
        }
      }).catch(() => {
        import('sonner').then(({ toast }) => toast.error('Failed to save profile to server'));
      });
    },
    [state, persist]
  );

  const saveOnboarding = useCallback(
    async (answers: OnboardingAnswers, step: number, completed = false) => {
      if (!state.profile?.userId || !state.mobileNumber) return false;

      try {
        const res = await fetch('/api/profile/save', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            user_id: state.profile.userId,
            mobile: state.mobileNumber,
            onboarding_answers: answers,
            onboarding_step: step,
            onboarding_completed: completed,
          }),
        });

        if (!res.ok) return false;

        persist({
          ...state,
          profile: {
            ...state.profile,
            onboardingAnswers: answers,
            onboardingStep: step,
            onboardingCompleted: completed,
          },
        });
        return true;
      } catch {
        return false;
      }
    },
    [persist, state]
  );

  const verifyEmail = useCallback(() => {
    const next: AuthState = {
      ...state,
      emailVerified: true,
      status: 'profile-complete',
    };
    persist(next);
  }, [state, persist]);

  const logout = useCallback(() => {
    // Explicitly revoke the Supabase session (Google sign-ins) and clear the
    // persisted cache so nothing restores the login afterwards.
    getSupabaseBrowserClient().auth.signOut().catch(() => {});
    clearPersisted();
    setState(defaultState);
    setPendingMobile(null);
  }, [clearPersisted]);

  // Strict auth check — blocks every action when logged out.
  // Opens the auth gate modal and returns false.
  const requireAuth = useCallback(() => {
    if (state.status === 'logged-out' || !state.mobileVerified) {
      setAuthGateOpen(true);
      return false;
    }
    return true;
  }, [state.status, state.mobileVerified]);

  const value = useMemo<AuthContextValue>(
    () => ({
      state,
      authReady,
      pendingMobile,
      sendOtp,
      verifyOtp,
      signInWithGoogle,
      demoLogin,
      changeMobile,
      setRole,
      completeProfile,
      saveOnboarding,
      verifyEmail,
      logout,
      requireAuth,
      authGateOpen,
      setAuthGateOpen,
    }),
    [
      state,
      authReady,
      pendingMobile,
      sendOtp,
      verifyOtp,
      signInWithGoogle,
      demoLogin,
      changeMobile,
      setRole,
      completeProfile,
      saveOnboarding,
      verifyEmail,
      logout,
      requireAuth,
      authGateOpen,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
