/**
 * Auth abstraction layer.
 *
 * These functions wrap Supabase Auth so that UI components don't
 * call supabase.auth.* directly. When migrating to MySQL + a
 * different auth provider, only these files change — components
 * keep calling getCurrentUser(), signIn(), signOut(), signUp().
 */

import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import type { Profile, DbResult, DbError } from '@/lib/db/types';
import { getProfileById, createProfile } from '@/lib/db/profiles';

function toDbError(error: unknown): DbError {
  if (error && typeof error === 'object' && 'message' in error) {
    const e = error as { message: string; code?: string };
    return { message: e.message, code: e.code ?? 'unknown' };
  }
  return { message: 'An unexpected error occurred', code: 'unknown' };
}

export interface AuthUser {
  id: string;
  email: string;
}

export interface AuthSession {
  user: AuthUser;
  profile: Profile | null;
}

export async function getCurrentUser(): Promise<DbResult<AuthSession | null>> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { data: sessionData, error } = await supabase.auth.getSession();

    if (error) return { data: null, error: toDbError(error) };
    if (!sessionData.session) return { data: null, error: null };

    const user = sessionData.session.user;
    const profileResult = await getProfileById(user.id);

    if (profileResult.error) {
      return {
        data: { user: { id: user.id, email: user.email ?? '' }, profile: null },
        error: null,
      };
    }

    return {
      data: {
        user: { id: user.id, email: user.email ?? '' },
        profile: profileResult.data,
      },
      error: null,
    };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}

export async function signIn(
  email: string,
  password: string
): Promise<DbResult<AuthSession>> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) return { data: null, error: toDbError(error) };

    const profileResult = await getProfileById(data.user.id);
    return {
      data: {
        user: { id: data.user.id, email: data.user.email ?? '' },
        profile: profileResult.data,
      },
      error: null,
    };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}

export async function signUp(
  email: string,
  password: string,
  fullName?: string
): Promise<DbResult<AuthSession>> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: fullName ? { data: { full_name: fullName } } : undefined,
    });

    if (error || !data.user) return { data: null, error: toDbError(error) };

    const user = data.user;
    const userId = user.id;
    let profile: Profile | null = null;

    if (userId) {
      const profileResult = await createProfile({
        fullName: fullName ?? '',
        email,
      });
      if (profileResult.data) profile = profileResult.data;
    }

    return {
      data: {
        user: { id: userId, email: user.email ?? '' },
        profile,
      },
      error: null,
    };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}

export async function signOut(): Promise<DbResult<void>> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { error } = await supabase.auth.signOut();
    if (error) return { data: null, error: toDbError(error) };
    return { data: undefined, error: null };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}

export async function onAuthStateChange(
  callback: (session: AuthSession | null) => void
): Promise<() => void> {
  const supabase = getSupabaseBrowserClient();
  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    (async () => {
      if (!session) {
        callback(null);
        return;
      }
      const profileResult = await getProfileById(session.user.id);
      callback({
        user: { id: session.user.id, email: session.user.email ?? '' },
        profile: profileResult.data,
      });
    })();
  });
  return () => data.subscription.unsubscribe();
}
