'use client';

import type { ReactNode } from 'react';

// Pull-to-refresh is disabled across the entire app.
export function PullToRefreshWrapper({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
