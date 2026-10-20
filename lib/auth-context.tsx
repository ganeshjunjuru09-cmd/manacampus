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
  changeMobile: () => void;
  setRole: (role: UserRole) => void;
  completeProfile: (profile: UserProfile) => void;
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
      // Login is DB-controlled: no new OTP is generated. Only codes already
      // stored in the otps table for this identifier can verify. The welcome
      // screen reads and displays the stored code for testing.
    },
    []
  );

  const verifyOtp = useCallback(
    async (code: string) => {
      if (!pendingMobile) return false;
      if (!/^\d{6}$/.test(code)) return false;

      const supabase = getSupabaseBrowserClient();
      const { data, error } = await supabase
        .from('otps')
        .select('id, code, used, expires_at')
        .eq('identifier', pendingMobile)
        .eq('used', false)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error || !data) return false;
      if (data.code !== code) return false;
      if (new Date(data.expires_at) < new Date()) return false;

      await supabase.from('otps').update({ used: true }).eq('id', data.id);

      const next: AuthState = {
        ...defaultState,
        status: state.profile ? 'profile-complete' : 'otp-verified',
        mobileNumber: pendingMobile,
        mobileVerified: true,
        emailVerified: false,
        profile: state.profile,
      };
      persist(next);
      return true;
    },
    [pendingMobile, state.profile, persist]
  );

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
      const next: AuthState = {
        ...state,
        status: 'profile-complete',
        profile: {
          ...profile,
          userId: profile.userId || `LS${Date.now().toString(36).toUpperCase().slice(-6)}`,
        },
      };
      persist(next);
    },
    [state, persist]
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
    persist(defaultState);
    setPendingMobile(null);
  }, [persist]);

  const requireAuth = useCallback(() => {
    if (state.status === 'logged-out') {
      setAuthGateOpen(true);
      return false;
    }
    return true;
  }, [state.status]);

  const value = useMemo<AuthContextValue>(
    () => ({
      state,
      pendingMobile,
      sendOtp,
      verifyOtp,
      changeMobile,
      setRole,
      completeProfile,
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
      changeMobile,
      setRole,
      completeProfile,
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
