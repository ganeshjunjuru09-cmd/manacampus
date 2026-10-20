'use client';

import { useCallback } from 'react';
import { useAuth } from '@/lib/auth-context';

export function useProtectedAction() {
  const { requireAuth } = useAuth();

  return useCallback(
    <T extends (...args: never[]) => unknown>(action: T): T => {
      return ((...args: Parameters<T>) => {
        if (!requireAuth()) return;
        return action(...args);
      }) as T;
    },
    [requireAuth]
  );
}
