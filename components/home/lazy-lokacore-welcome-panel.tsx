'use client';

import dynamic from 'next/dynamic';

const LokacoreWelcomePanel = dynamic(
  () => import('@/components/home/lokacore-welcome-panel').then((m) => m.LokacoreWelcomePanel),
  { ssr: false, loading: () => null }
);

export function LazyLokacoreWelcomePanel() {
  return <LokacoreWelcomePanel />;
}
