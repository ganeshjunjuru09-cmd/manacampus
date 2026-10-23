'use client';

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';

interface AdminUser {
  id: string;
  username: string;
  email: string | null;
  role: string;
}

interface AdminAuthState {
  isAuthenticated: boolean;
  user: AdminUser | null;
  loading: boolean;
}

interface AdminAuthContextValue extends AdminAuthState {
  login: (username: string, password: string, totpCode: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextValue | undefined>(undefined);

const STORAGE_KEY = 'lokasathi-admin-session';

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AdminAuthState>({
    isAuthenticated: false,
    user: null,
    loading: true,
  });

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const session = JSON.parse(raw);
        if (session.expiresAt && Date.now() < session.expiresAt) {
          setState({ isAuthenticated: true, user: session.user, loading: false });
          return;
        }
        sessionStorage.removeItem(STORAGE_KEY);
      }
    } catch {
    }
    setState({ isAuthenticated: false, user: null, loading: false });
  }, []);

  const login = useCallback(
    async (username: string, password: string, totpCode: string): Promise<{ success: boolean; error?: string }> => {
      try {
        const res = await fetch('/api/admin/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password, totpCode }),
        });

        if (res.status === 429) {
          return { success: false, error: 'Too many failed attempts. Please try again later.' };
        }

        const data = await res.json();

        if (!res.ok || !data.success) {
          return { success: false, error: data.error ?? 'Login failed' };
        }

        const session = {
          user: data.session.user,
          expiresAt: data.session.expiresAt,
        };
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
        setState({ isAuthenticated: true, user: data.session.user, loading: false });
        return { success: true };
      } catch {
        return { success: false, error: 'Network error. Please try again.' };
      }
    },
    []
  );

  const logout = useCallback(() => {
    sessionStorage.removeItem(STORAGE_KEY);
    setState({ isAuthenticated: false, user: null, loading: false });
  }, []);

  return (
    <AdminAuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth(): AdminAuthContextValue {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error('useAdminAuth must be used within AdminAuthProvider');
  return ctx;
}
