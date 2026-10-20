'use client';

import { useState, useCallback, useRef, type ReactNode } from 'react';
import { Heart } from 'lucide-react';

interface HeartBurstState {
  id: number;
  x: number;
  y: number;
  flyToX: number;
  flyToY: number;
}

interface DoubleTapLikeProps {
  children: ReactNode;
  onDoubleTap: () => void;
  likeButtonRef: React.RefObject<HTMLElement>;
  disabled?: boolean;
}

const PARTICLE_COUNT = 6;

export function DoubleTapLike({
  children,
  onDoubleTap,
  likeButtonRef,
  disabled = false,
}: DoubleTapLikeProps) {
  const [bursts, setBursts] = useState<HeartBurstState[]>([]);
  const lastTapRef = useRef<number>(0);
  const burstIdRef = useRef(0);
  const lastTapSourceRef = useRef<'touch' | null>(null);

  const handleDoubleTap = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      if (disabled) return;

      let clientX: number;
      let clientY: number;

      if ('touches' in e) {
        if (e.touches.length === 0) return;
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else {
        clientX = e.clientX;
        clientY = e.clientY;
      }

      const now = Date.now();
      const sinceLast = now - lastTapRef.current;

      if (sinceLast < 300) {
        e.preventDefault();
        e.stopPropagation();

        const target = e.target as HTMLElement;
        if (
          target.closest('button') ||
          target.closest('a') ||
          target.closest('input') ||
          target.closest('textarea') ||
          target.closest('select') ||
          target.closest('[data-interactive]') ||
          target.closest('[role="button"]')
        ) {
          lastTapRef.current = 0;
          return;
        }

        const likeBtn = likeButtonRef.current;
        let flyToX = clientX;
        let flyToY = clientY;

        if (likeBtn) {
          const rect = likeBtn.getBoundingClientRect();
          flyToX = rect.left + rect.width / 2;
          flyToY = rect.top + rect.height / 2;
        }

        const id = ++burstIdRef.current;
        setBursts((prev) => [
          ...prev,
          { id, x: clientX, y: clientY, flyToX, flyToY },
        ]);

        onDoubleTap();
        lastTapRef.current = 0;
        lastTapSourceRef.current = 'touch';

        setTimeout(() => {
          setBursts((prev) => prev.filter((b) => b.id !== id));
        }, 850);
      } else {
        lastTapRef.current = now;
      }
    },
    [disabled, likeButtonRef, onDoubleTap]
  );

  const handleDoubleClick = useCallback(
    (e: React.MouseEvent) => {
      if (lastTapSourceRef.current === 'touch') {
        lastTapSourceRef.current = null;
        return;
      }
      handleDoubleTap(e);
    },
    [handleDoubleTap]
  );

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      handleDoubleTap(e);
    },
    [handleDoubleTap]
  );

  return (
    <>
      <div
        onDoubleClick={handleDoubleClick}
        onTouchEnd={handleTouchEnd}
        style={{ touchAction: 'pan-y' }}
      >
        {children}
      </div>
      {bursts.map((burst) => (
        <HeartBurst
          key={burst.id}
          burst={burst}
        />
      ))}
    </>
  );
}

function HeartBurst({ burst }: { burst: HeartBurstState }) {
  const flyEndX = burst.flyToX - burst.x;
  const flyEndY = burst.flyToY - burst.y;

  const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
    const angle = (i / PARTICLE_COUNT) * Math.PI * 2;
    const dist = 30 + (i % 2) * 12;
    const px = Math.cos(angle) * dist;
    const py = Math.sin(angle) * dist;
    return { px, py, delay: i * 0.02 };
  });

  return (
    <>
      <div
        className="ls-heart-burst-overlay"
        style={{ left: burst.x, top: burst.y }}
      >
        <div className="ls-heart-burst-glow" />
        <div className="ls-heart-burst-icon">
          <Heart
            className="h-12 w-12"
            fill="hsl(var(--primary))"
            color="hsl(var(--primary))"
            strokeWidth={1}
          />
        </div>
        {particles.map((p, i) => (
          <span
            key={i}
            className="ls-heart-particle"
            style={{
              ['--ls-particle-end' as string]: `translate(calc(-50% + ${p.px}px), calc(-50% + ${p.py}px)) scale(0.1)`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>
      <div
        className="ls-heart-fly"
        style={{
          left: burst.x,
          top: burst.y,
          ['--ls-fly-end' as string]: `translate(calc(-50% + ${flyEndX}px), calc(-50% + ${flyEndY}px)) scale(0.2)`,
        }}
      >
        <Heart
          className="h-8 w-8"
          fill="hsl(var(--primary))"
          color="hsl(var(--primary))"
          strokeWidth={1}
        />
      </div>
    </>
  );
}
