'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { hapticMedium } from '@/lib/haptics';
import { lockScroll, unlockScroll } from '@/lib/scroll-lock';

interface UseSheetDragOptions {
  onDismiss: () => void;
  dismissThreshold?: number;
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
}

export function useSheetDrag({ onDismiss, dismissThreshold = 100, scrollContainerRef }: UseSheetDragOptions) {
  const [pullY, setPullY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartY = useRef(0);

  useEffect(() => {
    if (!isDragging) return;
    lockScroll('sheet-drag');
    return () => unlockScroll('sheet-drag');
  }, [isDragging]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    const target = e.target as Element;
    if (target.closest('input, textarea, select, button[type="submit"], [role="slider"], [contenteditable], [data-no-drag]')) return;
    dragStartY.current = e.touches[0].clientY;
    setIsDragging(true);
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging) return;
    const clientY = e.touches[0].clientY;
    const delta = clientY - dragStartY.current;
    const scrollTop = scrollContainerRef?.current?.scrollTop ?? 0;

    if (delta > 0 && scrollTop <= 0) {
      setPullY(delta);
    } else if (delta > 0 && scrollTop > 0) {
      dragStartY.current = clientY;
    }
  }, [isDragging, scrollContainerRef]);

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
    if (pullY > dismissThreshold) {
      hapticMedium();
      onDismiss();
    }
    setPullY(0);
  }, [pullY, dismissThreshold, onDismiss]);

  const dragStyle: React.CSSProperties = isDragging
    ? { transform: `translateY(${pullY}px)`, transition: 'none' }
    : pullY > 0
    ? { transform: 'translateY(0px)', transition: 'transform 0.3s ease' }
    : {};

  return {
    pullY,
    isDragging,
    dragStyle,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
  };
}
