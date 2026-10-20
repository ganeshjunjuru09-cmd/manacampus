'use client';

import { useState, useEffect, useRef, useCallback, memo, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface SwipeTab {
  id: string;
  label: string;
}

interface SwipePagerProps {
  tabs: SwipeTab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  children: ReactNode[];
}

const SWIPE_THRESHOLD = 40;
const DIRECTION_LOCK_RATIO = 1.5;
const DIRECTION_LOCK_MIN = 12;

export const SwipePager = memo(function SwipePager({
  tabs,
  activeTab,
  onTabChange,
  children,
}: SwipePagerProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [swipeOffset, setSwipeOffset] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isSwipingHorizontally = useRef(false);
  const lastSwipeOffset = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const scrollable = tabs.length > 4;

  const activeIndex = Math.max(0, tabs.findIndex((t) => t.id === activeTab));
  const count = tabs.length;

  useEffect(() => {
    if (!containerRef.current) return;
    const el = containerRef.current;
    const measure = () => setContainerWidth(el.offsetWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!scrollable) return;
    const tab = tabRefs.current[activeIndex];
    if (tab) {
      tab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [activeIndex, scrollable]);

  const handleTabChange = useCallback(
    (tabId: string) => {
      onTabChange(tabId);
      setIsAnimating(true);
      setSwipeOffset(0);
      setTimeout(() => setIsAnimating(false), 300);
    },
    [onTabChange]
  );

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    isSwipingHorizontally.current = false;
    lastSwipeOffset.current = 0;
  }, []);

  const onTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (touchStartX.current === null || touchStartY.current === null) return;
      const dx = e.touches[0].clientX - touchStartX.current;
      const dy = e.touches[0].clientY - touchStartY.current;

      if (!isSwipingHorizontally.current) {
        if (Math.abs(dy) > DIRECTION_LOCK_MIN) {
          touchStartX.current = null;
          return;
        }
        if (
          Math.abs(dx) > DIRECTION_LOCK_MIN &&
          Math.abs(dx) > Math.abs(dy) * DIRECTION_LOCK_RATIO
        ) {
          isSwipingHorizontally.current = true;
        } else {
          return;
        }
      }

      if (isSwipingHorizontally.current) {
        const target = e.target as HTMLElement;
        if (
          target.closest('input') ||
          target.closest('textarea') ||
          target.closest('select') ||
          target.closest('[data-scroll-x]')
        ) {
          return;
        }

        const maxDrag = containerWidth * 0.4;
        let damped = dx * 0.4;
        if (activeIndex === 0 && damped > 0) damped = 0;
        if (activeIndex === count - 1 && damped < 0) damped = 0;
        damped = Math.max(-maxDrag, Math.min(maxDrag, damped));
        setSwipeOffset(damped);
        lastSwipeOffset.current = damped;
      }
    },
    [activeIndex, count, containerWidth]
  );

  const onTouchEnd = useCallback(() => {
    if (touchStartX.current === null) {
      touchStartX.current = null;
      touchStartY.current = null;
      return;
    }

    const offset = lastSwipeOffset.current;
    if (isSwipingHorizontally.current && Math.abs(offset) > SWIPE_THRESHOLD) {
      if (offset < 0 && activeIndex < count - 1) {
        handleTabChange(tabs[activeIndex + 1].id);
      } else if (offset > 0 && activeIndex > 0) {
        handleTabChange(tabs[activeIndex - 1].id);
      }
    }
    setSwipeOffset(0);
    lastSwipeOffset.current = 0;
    touchStartX.current = null;
    touchStartY.current = null;
    isSwipingHorizontally.current = false;
  }, [activeIndex, count, tabs, handleTabChange]);

  const baseOffset = -activeIndex * containerWidth;
  const translateX = baseOffset + swipeOffset;
  const isSettled = touchStartX.current === null && !isSwipingHorizontally.current;

  return (
    <div className="flex flex-col">
      <div className={cn('ls-subtab-selector', scrollable && 'ls-subtab-selector--scrollable')}>
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            onClick={() => handleTabChange(tab.id)}
            className={cn(
              'ls-subtab-tab',
              activeTab === tab.id ? 'ls-subtab-tab--active' : 'ls-subtab-tab--inactive',
              scrollable && 'ls-subtab-tab--scrollable'
            )}
          >
            {tab.label}
          </button>
        ))}
        {!scrollable && (
          <div
            className="ls-subtab-indicator"
            style={{
              width: `${100 / count}%`,
              transform: `translateX(${activeIndex * 100}%)`,
              transition:
                isAnimating || isSettled
                  ? 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)'
                  : 'none',
            }}
          />
        )}
      </div>

      <div
        ref={containerRef}
        className="ls-mode-swipe-container"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="ls-mode-swipe-track"
          style={{
            width: `${containerWidth * count}px`,
            transform: `translateX(${translateX}px)`,
            transition:
              isAnimating || isSettled
                ? 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)'
                : 'none',
          }}
        >
          {children.map((child, i) => (
            <div
              key={tabs[i]?.id ?? i}
              className="ls-mode-panel"
              style={{ width: `${containerWidth}px` }}
            >
              {child}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});
