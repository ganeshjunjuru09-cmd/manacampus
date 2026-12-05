'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { lockScroll, unlockScroll } from '@/lib/scroll-lock';
import { X, Share2, Download } from 'lucide-react';

export interface ImageViewerProps {
  src: string;
  alt: string;
  open: boolean;
  onClose: () => void;
}

const MIN_SCALE = 1;
const MAX_SCALE = 4;
const DOUBLE_TAP_SCALE = 2;

export function ImageViewer({ src, alt, open, onClose }: ImageViewerProps) {
  const [scale, setScale] = useState(1);
  const [tx, setTx] = useState(0);
  const [ty, setTy] = useState(0);
  const [visible, setVisible] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [animate, setAnimate] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const pinchRef = useRef<{
    dist: number;
    startScale: number;
    startTx: number;
    startTy: number;
    midRelX: number;
    midRelY: number;
  } | null>(null);
  const panRef = useRef<{ x: number; y: number; startTx: number; startTy: number } | null>(null);
  const lastTapRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const historyEntryRef = useRef(false);
  const closingRef = useRef(false);

  // The actual fitted (contain) dimensions of the <img> element, pre-transform
  const getFittedSize = useCallback((): { w: number; h: number; cw: number; ch: number } => {
    const img = imgRef.current;
    const container = containerRef.current;
    if (!img || !container) return { w: 0, h: 0, cw: 0, ch: 0 };
    return {
      w: img.clientWidth,
      h: img.clientHeight,
      cw: container.clientWidth,
      ch: container.clientHeight,
    };
  }, []);

  // Clamp translation so the image can't be dragged beyond the viewport edges
  const clampTranslate = useCallback(
    (rawX: number, rawY: number, s: number): [number, number] => {
      const { w, h, cw, ch } = getFittedSize();
      if (w === 0 || h === 0) return [0, 0];

      const displayedW = w * s;
      const displayedH = h * s;

      let x = rawX;
      let y = rawY;

      if (displayedW <= cw) {
        x = 0;
      } else {
        const maxX = (displayedW - cw) / 2;
        x = Math.min(Math.max(x, -maxX), maxX);
      }
      if (displayedH <= ch) {
        y = 0;
      } else {
        const maxY = (displayedH - ch) / 2;
        y = Math.min(Math.max(y, -maxY), maxY);
      }
      return [x, y];
    },
    [getFittedSize]
  );

  // Animate in on open
  useEffect(() => {
    if (open) {
      setVisible(true);
      setScale(1);
      setTx(0);
      setTy(0);
      setImgLoaded(false);
      setAnimate(true);
    }
  }, [open]);

  const doClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    setVisible(false);
    setTimeout(() => {
      closingRef.current = false;
      onClose();
    }, 280);
  }, [onClose]);

  // History + body scroll lock
  useEffect(() => {
    if (!open) return;

    window.history.pushState({ ...window.history.state, manacampusViewer: true }, '');
    historyEntryRef.current = true;

    const handlePopState = () => {
      historyEntryRef.current = false;
      doClose();
    };
    window.addEventListener('popstate', handlePopState);
    lockScroll('image-viewer');

    return () => {
      window.removeEventListener('popstate', handlePopState);
      unlockScroll('image-viewer');
    };
  }, [open, doClose]);

  const closeViewer = useCallback(() => {
    if (historyEntryRef.current) {
      window.history.back();
      return;
    }
    doClose();
  }, [doClose]);

  // Reset to fitted state
  const resetTransform = useCallback(() => {
    setAnimate(true);
    setScale(1);
    setTx(0);
    setTy(0);
  }, []);

  // Double-tap: toggle between fitted and 2x centered on tap
  const doubleTapZoom = useCallback(
    (clientX: number, clientY: number) => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const relX = clientX - rect.left - rect.width / 2;
      const relY = clientY - rect.top - rect.height / 2;

      setAnimate(true);

      if (scale > 1.01) {
        // Return to fitted
        setScale(1);
        setTx(0);
        setTy(0);
      } else {
        // Zoom to DOUBLE_TAP_SCALE centered on tap point
        // tx_new = tx_old - relX * (newScale - oldScale)
        const newTx = tx - relX * (DOUBLE_TAP_SCALE - scale);
        const newTy = ty - relY * (DOUBLE_TAP_SCALE - scale);
        const [cx, cy] = clampTranslate(newTx, newTy, DOUBLE_TAP_SCALE);
        setScale(DOUBLE_TAP_SCALE);
        setTx(cx);
        setTy(cy);
      }
    },
    [scale, tx, ty, clampTranslate]
  );

  // Desktop double-click
  const handleDoubleClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      doubleTapZoom(e.clientX, e.clientY);
    },
    [doubleTapZoom]
  );

  // Wheel zoom (desktop)
  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setAnimate(false); // instant response during scroll-zoom

      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;

      setScale((prev) => {
        const delta = -e.deltaY * 0.0015;
        const next = Math.min(Math.max(prev + delta, MIN_SCALE), MAX_SCALE);
        // Zoom toward cursor
        const newTx = tx - relX * (next - prev);
        const newTy = ty - relY * (next - prev);
        const [cx, cy] = clampTranslate(newTx, newTy, next);
        setTx(cx);
        setTy(cy);
        return next;
      });
    },
    [tx, ty, clampTranslate]
  );

  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      if (e.touches.length === 2) {
        const t0 = e.touches[0];
        const t1 = e.touches[1];
        const dx = t0.clientX - t1.clientX;
        const dy = t0.clientY - t1.clientY;
        const container = containerRef.current;
        let midRelX = 0;
        let midRelY = 0;
        if (container) {
          const rect = container.getBoundingClientRect();
          midRelX = (t0.clientX + t1.clientX) / 2 - rect.left - rect.width / 2;
          midRelY = (t0.clientY + t1.clientY) / 2 - rect.top - rect.height / 2;
        }
        pinchRef.current = {
          dist: Math.hypot(dx, dy),
          startScale: scale,
          startTx: tx,
          startTy: ty,
          midRelX,
          midRelY,
        };
        panRef.current = null;
        setAnimate(false);
      } else if (e.touches.length === 1) {
        if (scale > 1.01) {
          panRef.current = {
            x: e.touches[0].clientX,
            y: e.touches[0].clientY,
            startTx: tx,
            startTy: ty,
          };
        }
        // Track for double-tap detection
        lastTapRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
          time: Date.now(),
        };
      }
    },
    [scale, tx, ty]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (e.touches.length === 2 && pinchRef.current) {
        e.preventDefault();
        const t0 = e.touches[0];
        const t1 = e.touches[1];
        const dx = t0.clientX - t1.clientX;
        const dy = t0.clientY - t1.clientY;
        const newDist = Math.hypot(dx, dy);
        const ratio = newDist / pinchRef.current.dist;
        const newScale = Math.min(
          Math.max(pinchRef.current.startScale * ratio, MIN_SCALE),
          MAX_SCALE
        );

        // Zoom toward the stored pinch midpoint
        const { startTx, startTy, startScale, midRelX, midRelY } = pinchRef.current;
        const newTx = startTx - midRelX * (newScale - startScale);
        const newTy = startTy - midRelY * (newScale - startScale);
        const [cx, cy] = clampTranslate(newTx, newTy, newScale);
        setScale(newScale);
        setTx(cx);
        setTy(cy);
      } else if (e.touches.length === 1 && panRef.current) {
        e.preventDefault();
        const dx = e.touches[0].clientX - panRef.current.x;
        const dy = e.touches[0].clientY - panRef.current.y;
        const [cx, cy] = clampTranslate(
          panRef.current.startTx + dx,
          panRef.current.startTy + dy,
          scale
        );
        setTx(cx);
        setTy(cy);
      }
    },
    [scale, clampTranslate]
  );

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (e.touches.length < 2) {
        pinchRef.current = null;
      }

      if (e.touches.length === 0) {
        panRef.current = null;

        // Double-tap detection on mobile
        const now = Date.now();
        const lastTap = lastTapRef.current;
        lastTapRef.current = null;

        if (lastTap && now - lastTap.time < 300) {
          // Check if there was a recent prior tap
          const prev = (lastTap as any)._prev as { x: number; y: number; time: number } | undefined;
          if (
            prev &&
            now - prev.time < 500 &&
            Math.abs(lastTap.x - prev.x) < 40 &&
            Math.abs(lastTap.y - prev.y) < 40
          ) {
            // Double tap detected
            doubleTapZoom(lastTap.x, lastTap.y);
            return;
          }
          // Store as potential first tap of a double-tap
          lastTapRef.current = {
            x: lastTap.x,
            y: lastTap.y,
            time: lastTap.time,
            _prev: { x: lastTap.x, y: lastTap.y, time: lastTap.time },
          } as any;
        }

        // If scale snaps back below 1.01 after pinch ends, reset to fitted
        if (scale < 1.01) {
          resetTransform();
        }
      }
    },
    [scale, doubleTapZoom, resetTransform]
  );

  const handleDownload = useCallback(async () => {
    try {
      const res = await fetch(src, { mode: 'cors' });
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'manacampus-image.jpg';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      window.open(src, '_blank');
    }
  }, [src]);

  const handleShare = useCallback(async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: alt, text: alt, url: src });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(src);
      }
    } catch {
      // user cancelled
    }
  }, [src, alt]);

  const handleOverlayClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) closeViewer();
    },
    [closeViewer]
  );

  if (!open) return null;

  return (
    <div
      ref={containerRef}
      className={`ls-image-viewer-overlay ${visible ? 'ls-image-viewer-overlay--visible' : ''}`}
      onClick={handleOverlayClick}
      onWheel={handleWheel}
      onDoubleClick={handleDoubleClick}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <button
        type="button"
        className="ls-image-viewer-close"
        onClick={(e) => { e.stopPropagation(); closeViewer(); }}
        aria-label="Close"
      >
        <X className="h-5 w-5" />
      </button>
      <button
        type="button"
        className="ls-image-viewer-share"
        onClick={(e) => { e.stopPropagation(); handleShare(); }}
        aria-label="Share"
      >
        <Share2 className="h-5 w-5" />
      </button>
      <button
        type="button"
        className="ls-image-viewer-download"
        onClick={(e) => { e.stopPropagation(); handleDownload(); }}
        aria-label="Download"
      >
        <Download className="h-5 w-5" />
      </button>
      <div className="ls-image-viewer-img-wrapper">
        {!imgLoaded && <div className="ls-image-viewer-loader" />}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          className={`ls-image-viewer-img ${imgLoaded ? 'ls-image-viewer-img--loaded' : ''} ${animate ? 'ls-image-viewer-img--animate' : ''}`}
          style={{
            transform: `translate(${tx}px, ${ty}px) scale(${scale})`,
          }}
          onClick={(e) => e.stopPropagation()}
          onLoad={() => setImgLoaded(true)}
          draggable={false}
        />
      </div>
    </div>
  );
}
