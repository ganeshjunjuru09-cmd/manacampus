'use client';

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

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
const SESSION_DURATION = 1000 * 60 * 60 * 4;

async function sha256(text: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function base32Decode(base32: string): Uint8Array {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const clean = base32.replace(/=+$/, '').toUpperCase();
  const bytes: number[] = [];
  let buffer = 0;
  let bitsLeft = 0;
  for (const char of clean) {
    const value = alphabet.indexOf(char);
    if (value === -1) continue;
    buffer = (buffer << 5) | value;
    bitsLeft += 5;
    if (bitsLeft >= 8) {
      bytes.push((buffer >> (bitsLeft - 8)) & 0xff);
      bitsLeft -= 8;
    }
  }
  return new Uint8Array(bytes);
}

async function verifyTOTP(token: string, secret: string): Promise<boolean> {
  try {
    const key = base32Decode(secret);
    const epoch = Math.floor(Date.now() / 1000);
    const counter = Math.floor(epoch / 30);
    const buffer = new ArrayBuffer(8);
    const view = new DataView(buffer);
    view.setUint32(0, Math.floor(counter / 0x100000000));
    view.setUint32(4, counter & 0xffffffff);
    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      key,
      { name: 'HMAC', hash: 'SHA-1' },
      false,
      ['sign']
    );
    const hmac = new Uint8Array(await crypto.subtle.sign('HMAC', cryptoKey, buffer));
    const offset = hmac[hmac.length - 1] & 0x0f;
    const binary =
      ((hmac[offset] & 0x7f) << 24) |
      ((hmac[offset + 1] & 0xff) << 16) |
      ((hmac[offset + 2] & 0xff) << 8) |
      (hmac[offset + 3] & 0xff);
    const otp = binary % 1000000;
    const expected = otp.toString().padStart(6, '0');
    if (token === expected) return true;
    const prevCounter = counter - 1;
    const prevBuffer = new ArrayBuffer(8);
    const prevView = new DataView(prevBuffer);
    prevView.setUint32(0, Math.floor(prevCounter / 0x100000000));
    prevView.setUint32(4, prevCounter & 0xffffffff);
    const prevHmac = new Uint8Array(await crypto.subtle.sign('HMAC', cryptoKey, prevBuffer));
    const prevOffset = prevHmac[prevHmac.length - 1] & 0x0f;
    const prevBinary =
      ((prevHmac[prevOffset] & 0x7f) << 24) |
      ((prevHmac[prevOffset + 1] & 0xff) << 16) |
      ((prevHmac[prevOffset + 2] & 0xff) << 8) |
      (prevHmac[prevOffset + 3] & 0xff);
    const prevOtp = (prevBinary % 1000000).toString().padStart(6, '0');
    return token === prevOtp;
  } catch {
    return false;
  }
}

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
        if (Date.now() - session.timestamp < SESSION_DURATION) {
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
      const supabase = getSupabaseBrowserClient();
      const { data: adminRow, error } = await supabase
        .from('admin_users')
        .select('*')
        .eq('username', username)
        .eq('is_active', true)
        .single();

      if (error || !adminRow) {
        return { success: false, error: 'Invalid credentials' };
      }

      const passwordHash = await sha256(password);
      if (passwordHash !== adminRow.password_hash) {
        return { success: false, error: 'Invalid credentials' };
      }

      if (adminRow.is_2fa_enabled) {
        if (!totpCode || totpCode.length !== 6) {
          return { success: false, error: 'Enter the 6-digit code from your authenticator app' };
        }
        if (!adminRow.totp_secret) {
          return { success: false, error: '2FA is enabled but no secret is configured. Contact system administrator.' };
        }
        const valid = await verifyTOTP(totpCode, adminRow.totp_secret);
        if (!valid) {
          return { success: false, error: 'Invalid 2FA code. Please try again.' };
        }
      }

      const user: AdminUser = {
        id: adminRow.id,
        username: adminRow.username,
        email: adminRow.email,
        role: adminRow.role,
      };

      const session = { user, timestamp: Date.now() };
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
      setState({ isAuthenticated: true, user, loading: false });
      return { success: true };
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
