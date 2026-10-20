'use client';

import { useEffect, useRef, useState, useCallback, type ReactNode } from 'react';
import { hapticMedium } from '@/lib/haptics';
import { cn } from '@/lib/utils';

const PULL_THRESHOLD = 70;
const MAX_PULL = 120;
const RESISTANCE = 0.4;
const REFRESH_DURATION = 900;

interface PullToRefreshProps {
  children: ReactNode;
  onRefresh?: () => void | Promise<void>;
  disabled?: boolean;
}

export function PullToRefresh({ children, onRefresh, disabled }: PullToRefreshProps) {
  const [pullDistance, setPullDistance] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const touchStartY = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const isPulling = useRef(false);
  const isRefreshingRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const findScrollContainer = useCallback((fromEl?: Element | null): HTMLElement | null => {
    if (typeof document === 'undefined') return null;
    if (scrollContainerRef.current && document.contains(scrollContainerRef.current) && !fromEl) {
      return scrollContainerRef.current;
    }
    let el: Element | null = fromEl ?? containerRef.current?.parentElement ?? null;
    // Walk up from the touch target (or wrapper) to find the nearest scrollable ancestor
    while (el) {
      const style = getComputedStyle(el);
      if (
        (style.overflowY === 'auto' || style.overflowY === 'scroll') &&
        el.scrollHeight > el.clientHeight
      ) {
        const found = el as HTMLElement;
        scrollContainerRef.current = found;
        return found;
      }
      el = el.parentElement;
    }
    scrollContainerRef.current = document.scrollingElement as HTMLElement | null;
    return scrollContainerRef.current;
  }, []);

  const isInteractive = useCallback((target: EventTarget | null) => {
    if (!target || !(target instanceof Element)) return false;
    const tag = target.tagName.toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return true;
    if (target.closest('input, textarea, select, [contenteditable], [role="slider"], video, [data-no-pull], [role="dialog"], [data-radix-dialog-overlay]')) return true;
    return false;
  }, []);

  const handleTouchStart = useCallback(
    (e: Event) => {
      if (disabled || isRefreshingRef.current) return;
      if (isInteractive(e.target)) {
        touchStartY.current = null;
        return;
      }
      if (typeof document !== 'undefined' && document.querySelector('[data-radix-dialog-overlay], [data-state="open"][role="dialog"]')) {
        touchStartY.current = null;
        return;
      }
      // Don't activate pull-to-refresh when the page is zoomed — pinch-zoom
      // breaks scrollTop assumptions and causes false refresh triggers.
      if (typeof window !== 'undefined' && window.visualViewport && window.visualViewport.scale > 1.0) {
        touchStartY.current = null;
        return;
      }
      const touchEvent = e as TouchEvent;
      // Find scroll container from the actual touch target
      const fromEl = e.target instanceof Element ? e.target : null;
      const sc = findScrollContainer(fromEl);
      if (!sc || sc.scrollTop > 0) {
        touchStartY.current = null;
        return;
      }
      touchStartY.current = touchEvent.touches[0].clientY;
      touchStartX.current = touchEvent.touches[0].clientX;
      isPulling.current = false;
    },
    [disabled, findScrollContainer, isInteractive]
  );

  const handleTouchMove = useCallback(
    (e: Event) => {
      if (touchStartY.current === null || disabled) return;
      const touchEvent = e as TouchEvent;
      const deltaY = touchEvent.touches[0].clientY - touchStartY.current;
      const deltaX = touchEvent.touches[0].clientX - (touchStartX.current ?? 0);

      // Horizontal-dominant gesture — let native handle it (carousels, etc.)
      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 10) {
        isPulling.current = false;
        return;
      }

      // Scrolling up (deltaY <= 0) — never interfere with upward scroll.
      // Use a small dead-zone so micro-jitter when zoomed doesn't trigger a pull.
      if (deltaY <= 2) {
        if (isPulling.current) {
          isPulling.current = false;
          if (rafRef.current) cancelAnimationFrame(rafRef.current);
          rafRef.current = requestAnimationFrame(() => setPullDistance(0));
        }
        return;
      }

      // Re-check scroll position from the touch target — bail if not at top.
      // Also bail if the page is zoomed (visualViewport.scale > 1).
      if (typeof window !== 'undefined' && window.visualViewport && window.visualViewport.scale > 1.0) {
        isPulling.current = false;
        touchStartY.current = null;
        return;
      }
      const fromEl = e.target instanceof Element ? e.target : null;
      const sc = findScrollContainer(fromEl);
      if (!sc || sc.scrollTop > 0) {
        isPulling.current = false;
        touchStartY.current = null;
        return;
      }

      // Only activate pull-to-refresh after threshold and when at top
      if (!isPulling.current && deltaY > 8) {
        isPulling.current = true;
      }

      if (isPulling.current) {
        // preventDefault only when we're actually pulling — never blocks normal scroll
        try { e.preventDefault(); } catch {}
        const damped = Math.min(deltaY * RESISTANCE, MAX_PULL);
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => setPullDistance(damped));
      }
    },
    [disabled, findScrollContainer]
  );

  const handleTouchEnd = useCallback(() => {
    if (touchStartY.current === null) return;
    const wasPulling = isPulling.current;
    const currentPull = pullDistance;
    touchStartY.current = null;
    touchStartX.current = null;
    isPulling.current = false;

    if (!wasPulling) return;

    if (currentPull >= PULL_THRESHOLD) {
      hapticMedium();
      isRefreshingRef.current = true;
      setIsRefreshing(true);
      setPullDistance(0);

      const doRefresh = async () => {
        try {
          if (onRefresh) {
            await onRefresh();
          } else {
            await new Promise((resolve) => setTimeout(resolve, 400));
            if (typeof window !== 'undefined') {
              window.location.reload();
              return;
            }
            setRefreshKey((k) => k + 1);
          }
        } finally {
          setTimeout(() => {
            isRefreshingRef.current = false;
            setIsRefreshing(false);
          }, REFRESH_DURATION);
        }
      };
      doRefresh();
    } else {
      setPullDistance(0);
    }
  }, [pullDistance, onRefresh]);

  useEffect(() => {
    if (disabled) return;
    // Attach to window so we can find the correct scroll container from the touch target
    // regardless of which swipe-pager panel is currently active.
    const target: EventTarget = window;

    target.addEventListener('touchstart', handleTouchStart, { passive: true });
    target.addEventListener('touchmove', handleTouchMove, { passive: false });
    target.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      target.removeEventListener('touchstart', handleTouchStart);
      target.removeEventListener('touchmove', handleTouchMove);
      target.removeEventListener('touchend', handleTouchEnd);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [disabled, handleTouchStart, handleTouchMove, handleTouchEnd]);

  const progress = Math.min(pullDistance / PULL_THRESHOLD, 1);
  const showIndicator = pullDistance > 0 || isRefreshing;
  const translate = isRefreshing ? 40 : pullDistance;

  return (
    <div ref={containerRef} className="relative h-full" data-refresh-key={refreshKey}>
      {showIndicator && (
        <div
          className="ls-ptr-indicator"
          style={{ height: isRefreshing ? 40 : pullDistance }}
        >
          <div
            className="ls-ptr-dots"
            style={{ transform: `scale(${isRefreshing ? 1 : Math.min(progress * 1.2, 1)})` }}
          >
            {isRefreshing ? (
              <span className="ls-ptr-dot-spinner">
                <span className="ls-ptr-dot" />
                <span className="ls-ptr-dot" />
                <span className="ls-ptr-dot" />
              </span>
            ) : (
              <span
                className={cn(
                  'ls-ptr-dot-pull',
                  progress >= 1 && 'ls-ptr-dot-pull--ready'
                )}
                style={{ transform: `rotate(${progress * 360}deg)` }}
              />
            )}
          </div>
          {isRefreshing && (
            <span className="ls-ptr-label">Refreshing…</span>
          )}
        </div>
      )}
      <div
        style={{
          height: '100%',
          transform: `translateY(${translate}px)`,
          transition: isPulling.current ? 'none' : 'transform 0.3s ease',
        }}
      >
        {children}
      </div>
    </div>
  );
}
