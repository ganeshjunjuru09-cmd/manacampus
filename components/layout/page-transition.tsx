'use client';

import { useEffect, useState, useRef, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

const mainTabs = ['/feeds', '/more', '/search', '/community'];

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [animClass, setAnimClass] = useState('');
  const prevPath = useRef(pathname);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (pathname === prevPath.current) return;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      prevPath.current = pathname;
      return;
    }

    const prevIndex = mainTabs.indexOf(prevPath.current);
    const nextIndex = mainTabs.indexOf(pathname);

    let direction: 'forward' | 'back' = 'forward';
    if (prevIndex !== -1 && nextIndex !== -1) {
      direction = nextIndex > prevIndex ? 'forward' : 'back';
    } else if (pathname === '/' && prevPath.current !== '/') {
      direction = 'back';
    }

    setAnimClass(direction === 'forward' ? 'ls-page-enter-forward' : 'ls-page-enter-back');
    prevPath.current = pathname;

    const t = setTimeout(() => setAnimClass(''), 200);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <div className={`ls-page-transition ${animClass}`}>
      {children}
    </div>
  );
}
