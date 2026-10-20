'use client';

import { usePathname } from 'next/navigation';
import { GlobalBottomNav } from '@/components/layout/global-bottom-nav';

const MAIN_TABS = ['/home', '/feeds'];

export function MobileNav() {
  const pathname = usePathname();
  const showNav = MAIN_TABS.includes(pathname);

  if (!showNav) {
    return null;
  }

  return (
    <>
      <GlobalBottomNav />
      <style>{`
        #main-content { padding-bottom: calc(3.5rem + env(safe-area-inset-bottom, 0px)) !important; }
      `}</style>
    </>
  );
}
