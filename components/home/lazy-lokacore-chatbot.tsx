'use client';

import dynamic from 'next/dynamic';

const LokacoreChatbot = dynamic(
  () => import('@/components/home/lokacore-chatbot').then((m) => m.LokacoreChatbot),
  { ssr: false, loading: () => null }
);

export function LazyLokacoreChatbot() {
  return <LokacoreChatbot />;
}
