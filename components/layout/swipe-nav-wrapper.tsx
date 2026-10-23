'use client';

import { useEffect, useRef, useCallback, useState, type ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import dynamic from 'next/dynamic';

const SWIPE_THRESHOLD = 40;
const DIRECTION_LOCK_MIN = 12;
const DIRECTION_LOCK_RATIO = 1.5;
const DAMPING = 0.4;
const MAX_DRAG_RATIO = 0.4;
const TRANSITION = 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)';

const mainTabs = ['/home', '/feeds', '/more'];

import { RouteShimmer } from '@/components/layout/route-shimmer';

const tabPanels: Record<string, React.ComponentType> = {
  '/home': dynamic(() => import('@/components/page-contents/home-content').then((m) => m.HomePageContent), { ssr: false, loading: () => <RouteShimmer /> }),
  '/feeds': dynamic(() => import('@/components/page-contents/feeds-content').then((m) => m.FeedsPageContent), { ssr: false, loading: () => <RouteShimmer /> }),
  '/more': dynamic(() => import('@/components/page-contents/more-content').then((m) => m.MorePageContent), { ssr: false, loading: () => <RouteShimmer /> }),
};

interface SwipeNavWrapperProps {
  children: ReactNode;
}

export function SwipeNavWrapper({ children }: SwipeNavWrapperProps) {
  const pathname = usePathname();
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const mountedRef = useRef(false);
  const [containerWidth, setContainerWidth] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [targetTab, setTargetTab] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const [visitedTabs, setVisitedTabs] = useState<Set<string>>(new Set());

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isSwiping = useRef(false);
  const lastDragOffset = useRef(0);
  const cleanupRef = useRef<(() => void) | null>(null);

  const currentTabIndex = mainTabs.indexOf(pathname);

  const effectiveIndex = targetTab !== null ? targetTab : currentTabIndex;

  useEffect(() => {
    if (currentTabIndex !== -1) {
      setVisitedTabs((prev) => {
        if (prev.has(pathname)) return prev;
        const next = new Set(prev);
        next.add(pathname);
        return next;
      });
    }
  }, [pathname, currentTabIndex]);

  useEffect(() => {
    if (currentTabIndex === -1) return;
    // Defer to next frame so the ref is attached after React commits the pager div
    const raf = requestAnimationFrame(() => {
      if (!containerRef.current) return;
      const el = containerRef.current;
      const measure = () => {
        setContainerWidth(el.offsetWidth);
        if (!mountedRef.current) {
          mountedRef.current = true;
          requestAnimationFrame(() => requestAnimationFrame(() => setMounted(true)));
        }
      };
      measure();
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      cleanupRef.current = () => ro.disconnect();
    });
    return () => {
      cancelAnimationFrame(raf);
      cleanupRef.current?.();
    };
  }, [currentTabIndex]);

  useEffect(() => {
    if (targetTab !== null && pathname === mainTabs[targetTab]) {
      const timer = setTimeout(() => {
        setTargetTab(null);
        setIsAnimating(false);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [pathname, targetTab]);

  useEffect(() => {
    if (currentTabIndex === -1) return;
    const handleNavToTab = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (
        detail &&
        typeof detail.targetIndex === 'number' &&
        detail.targetIndex >= 0 &&
        detail.targetIndex < mainTabs.length
      ) {
        const nextIndex = detail.targetIndex;
        setVisitedTabs((prev) => {
          const next = new Set(prev);
          next.add(mainTabs[nextIndex]);
          return next;
        });
        setTargetTab(nextIndex);
        setIsAnimating(true);
        setDragOffset(0);
        window.setTimeout(() => router.push(mainTabs[nextIndex]), 300);
      }
    };
    window.addEventListener('ls-nav-to-tab', handleNavToTab);
    return () => window.removeEventListener('ls-nav-to-tab', handleNavToTab);
  }, [currentTabIndex, router]);

  const onTouchStart = useCallback((_e: React.TouchEvent) => {
    // Horizontal swipe between tabs disabled — navigation via bottom nav only
  }, []);

  const onTouchMove = useCallback((_e: React.TouchEvent) => {
    // Horizontal swipe between tabs disabled
  }, []);

  const onTouchEnd = useCallback(() => {
    // Horizontal swipe between tabs disabled
  }, []);

  if (currentTabIndex === -1) {
    return <>{children}</>;
  }

  const trackWidth = containerWidth * mainTabs.length;
  const baseOffset = -effectiveIndex * containerWidth;
  const translateX = baseOffset + dragOffset;
  const isSettled = touchStartX.current === null && !isSwiping.current;

  const trackStyle: React.CSSProperties = {
    width: containerWidth > 0 ? `${trackWidth}px` : '100%',
    height: '100%',
    transform: containerWidth > 0 ? `translateX(${translateX}px)` : 'translateX(0)',
    transition: [
      mounted && (isAnimating || isSettled || (!isDragging && targetTab !== null))
        ? TRANSITION
        : 'none',
    ].filter(Boolean).join(', '),
  };

  const panelStyle: React.CSSProperties = {
    width: `${containerWidth}px`,
  };

  return (
    <div
      ref={containerRef}
      className="ls-swipe-pager-container"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      <div className="ls-swipe-pager-track" style={trackStyle}>
        {mainTabs.map((tab) => {
          const Panel = tabPanels[tab];
          const isActive = tab === pathname;
          const hasVisited = visitedTabs.has(tab);
          return (
            <div
              key={tab}
              className="ls-swipe-pager-panel"
              style={panelStyle}
              aria-hidden={!isActive}
            >
              {hasVisited ? <Panel /> : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
