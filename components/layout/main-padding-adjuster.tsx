'use client';

import { usePathname } from 'next/navigation';

export function MainPaddingAdjuster() {
  const pathname = usePathname();
  const isFeedDetail = pathname.startsWith('/feeds/') && pathname !== '/feeds';

  if (!isFeedDetail) return null;

  return (
    <style>{`
      #main-content { padding-bottom: 0 !important; }
    `}</style>
  );
}
