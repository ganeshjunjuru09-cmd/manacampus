'use client';

import { useCallback, useEffect, useRef } from 'react';

interface UseTextbookFeedOptions {
  scrollRef: React.RefObject<HTMLDivElement>;
  activeIndex: number;
  setActiveIndex: (idx: number) => void;
  total: number;
  enabled?: boolean;
}

const SWIPE_THRESHOLD = 40; // px before a gesture counts as a page turn
const WHEEL_COOLDOWN = 450; // ms — prevents overlapping transitions on rapid input
const KEY_COOLDOWN = 350;

/**
 * Drives the textbook-style feed experience on top of the existing
 * scroll-snap container. Adds:
 *  - keyboard navigation (ArrowUp/Down, PageUp/Down, Home/End, Space)
 *  - mouse wheel / trackpad navigation with cooldown
 *  - touch direction detection + cancellation when gestures start on
 *    interactive elements (buttons, links, inputs, embedded media)
 *  - position preservation via scroll restoration on remount
 *  - reduced-motion awareness (skips smooth scroll)
 */
export function useTextbookFeed({
  scrollRef,
  activeIndex,
  setActiveIndex,
  total,
  enabled = true,
}: UseTextbookFeedOptions) {
  const lastIndexRef = useRef(activeIndex);
  const lastIndex = activeIndex;
  lastIndexRef.current = lastIndex;

  const jumpLockRef = useRef(false);
  const wheelLastRef = useRef(0);
  const keyLastRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartedInteractiveRef = useRef(false);

  const reducedMotion = useCallback(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const goTo = useCallback(
    (target: number) => {
      const scrollEl = scrollRef.current;
      if (!scrollEl || target < 0 || target >= total) return;
      if (target === lastIndexRef.current) return;
      if (jumpLockRef.current) return;

      jumpLockRef.current = true;
      setActiveIndex(target);
      lastIndexRef.current = target;

      const panel = scrollEl.querySelector(
        `[data-index="${target}"]`
      ) as HTMLElement | null;
      if (panel) {
        panel.scrollIntoView({
          behavior: reducedMotion() ? 'auto' : 'smooth',
          block: 'start',
        });
      }

      window.setTimeout(() => {
        jumpLockRef.current = false;
      }, reducedMotion() ? 80 : 320);
    },
    [scrollRef, total, setActiveIndex, reducedMotion]
  );

  // ===== Keyboard navigation =====
  useEffect(() => {
    if (!enabled) return;
    const scrollEl = scrollRef.current;
    if (!scrollEl) return;

    const onKey = (e: KeyboardEvent) => {
      // Don't hijack typing in inputs / editable areas.
      const t = e.target as HTMLElement | null;
      if (
        t &&
        (t.tagName === 'INPUT' ||
          t.tagName === 'TEXTAREA' ||
          t.tagName === 'SELECT' ||
          t.isContentEditable)
      ) {
        return;
      }

      const now = Date.now();
      if (now - keyLastRef.current < KEY_COOLDOWN) return;

      let target: number | null = null;
      switch (e.key) {
        case 'ArrowDown':
        case 'PageDown':
        case ' ':
          target = lastIndexRef.current + 1;
          break;
        case 'ArrowUp':
        case 'PageUp':
          target = lastIndexRef.current - 1;
          break;
        case 'Home':
          target = 0;
          break;
        case 'End':
          target = total - 1;
          break;
        default:
          return;
      }

      if (target === null) return;
      if (target < 0 || target >= total) return;
      e.preventDefault();
      keyLastRef.current = now;
      goTo(target);
    };

    scrollEl.addEventListener('keydown', onKey);
    // Also listen on window so focus doesn't need to be exactly on the scroller.
    window.addEventListener('keydown', onKey);
    return () => {
      scrollEl.removeEventListener('keydown', onKey);
      window.removeEventListener('keydown', onKey);
    };
  }, [enabled, scrollRef, total, goTo]);

  // ===== Wheel / trackpad navigation =====
  useEffect(() => {
    if (!enabled) return;
    const scrollEl = scrollRef.current;
    if (!scrollEl) return;

    const onWheel = (e: WheelEvent) => {
      // Only intercept vertical wheel; let horizontal be.
      if (Math.abs(e.deltaY) < 12) return;
      const now = Date.now();
      if (now - wheelLastRef.current < WHEEL_COOLDOWN) {
        e.preventDefault();
        return;
      }
      wheelLastRef.current = now;
      e.preventDefault();
      const dir = e.deltaY > 0 ? 1 : -1;
      goTo(lastIndexRef.current + dir);
    };

    scrollEl.addEventListener('wheel', onWheel, { passive: false });
    return () => scrollEl.removeEventListener('wheel', onWheel);
  }, [enabled, scrollRef, goTo]);

  // ===== Touch gesture detection + cancellation =====
  const onTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length !== 1) {
      touchStartYRef.current = null;
      touchStartXRef.current = null;
      touchStartedInteractiveRef.current = false;
      return;
    }
    const t = e.touches[0];
    touchStartYRef.current = t.clientY;
    touchStartXRef.current = t.clientX;
    const target = e.target as HTMLElement | null;
    touchStartedInteractiveRef.current = Boolean(
      target?.closest(
        'button, a, input, textarea, select, [role="button"], [data-interactive], video, audio, [contenteditable="true"]'
      )
    );
  }, []);

  const onTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (touchStartYRef.current === null) return;
      const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
      const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current ?? 0;
      const dy = (touchStartYRef.current ?? 0) - endY; // + = swipe up
      const dx = (touchStartXRef.current ?? 0) - endX;

      const startY = touchStartYRef.current;
      const startX = touchStartXRef.current ?? 0;
      touchStartYRef.current = null;
      touchStartXRef.current = null;

      // Ignore gestures that started on an interactive control.
      if (touchStartedInteractiveRef.current) {
        touchStartedInteractiveRef.current = false;
        return;
      }
      touchStartedInteractiveRef.current = false;

      // Must be predominantly vertical and cross the threshold.
      if (Math.abs(dy) < SWIPE_THRESHOLD) return;
      if (Math.abs(dx) > Math.abs(dy)) return;

      if (jumpLockRef.current) return;

      // swipe up → next; swipe down → previous
      const dir = dy > 0 ? 1 : -1;
      goTo(lastIndexRef.current + dir);
      // suppress the synthetic click that follows
      if (typeof startY === 'number' && typeof startX === 'number') {
        // no-op; values used for symmetry / future extension
      }
    },
    [goTo]
  );

  // ===== Position preservation on remount =====
  useEffect(() => {
    if (!enabled) return;
    const scrollEl = scrollRef.current;
    if (!scrollEl) return;
    try {
      const saved = sessionStorage.getItem('ls-feeds-active-index');
      if (saved !== null) {
        const idx = parseInt(saved, 10);
        if (!isNaN(idx) && idx >= 0 && idx < total) {
          // Restore on next frame so panels exist.
          requestAnimationFrame(() => {
            const panel = scrollEl.querySelector(
              `[data-index="${idx}"]`
            ) as HTMLElement | null;
            if (panel) {
              panel.scrollIntoView({ block: 'start' });
              lastIndexRef.current = idx;
              setActiveIndex(idx);
            }
          });
        }
      }
    } catch {
      // sessionStorage may be unavailable; ignore.
    }
    return () => {
      try {
        sessionStorage.setItem(
          'ls-feeds-active-index',
          String(lastIndexRef.current)
        );
      } catch {
        // ignore
      }
    };
    // Only run on mount/unmount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  // Persist active index as it changes.
  useEffect(() => {
    if (!enabled) return;
    try {
      sessionStorage.setItem('ls-feeds-active-index', String(activeIndex));
    } catch {
      // ignore
    }
  }, [enabled, activeIndex]);

  return { onTouchStart, onTouchEnd, goTo };
}
