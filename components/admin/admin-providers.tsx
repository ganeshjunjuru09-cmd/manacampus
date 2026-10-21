'use client';

import { type ReactNode } from 'react';
import { AdminAuthProvider } from '@/lib/admin-auth-context';

export function AdminProviders({ children }: { children: ReactNode }) {
  return <AdminAuthProvider>{children}</AdminAuthProvider>;
}
