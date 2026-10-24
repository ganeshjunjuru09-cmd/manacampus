'use client';

import { usePathname } from 'next/navigation';
import { GlobalBottomNav } from '@/components/layout/global-bottom-nav';

const MAIN_TABS = ['/home', '/search', '/saved', '/profile'];

export function MobileNav() {
  const pathname = usePathname();
  const showNav = MAIN_TABS.some((tab) => pathname === tab || pathname.startsWith(tab + '/'));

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
