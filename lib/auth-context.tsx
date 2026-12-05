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
  const [pendingMobile, setPendingMobile] = useState<string | null>(null);
  const [authGateOpen, setAuthGateOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AuthState;
        setState(parsed);
      }
    } catch {
      // ignore parse errors
    }
  }, []);

  const persist = useCallback((next: AuthState) => {
    setState(next);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }, []);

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

      const next: AuthState = {
        ...defaultState,
        status: profile ? 'profile-complete' : 'otp-verified',
        mobileNumber: pendingMobile,
        mobileVerified: true,
        emailVerified: profile?.email ? Boolean(profile.email) : false,
        profile,
      };
      persist(next);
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

      try {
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
      } catch {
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
      }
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
    const supabase = getSupabaseBrowserClient();
    supabase.auth.signOut().catch(() => {});
    persist(defaultState);
    setPendingMobile(null);
  }, [persist]);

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
