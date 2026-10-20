'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { TrustBadge } from '@/components/trust/trust-badge';
import { featuredSlides, type CarouselSlide } from '@/lib/home-data';
import { cn } from '@/lib/utils';

const AUTO_ROTATE_MS = 6000;
const TICK_MS = 50;
const TICK_INCREMENT = (TICK_MS / AUTO_ROTATE_MS) * 100;

interface FeaturedCarouselProps {
  slides?: CarouselSlide[];
}

export function FeaturedCarousel({ slides = featuredSlides }: FeaturedCarouselProps = {}) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const count = slides.length;

  const goTo = useCallback((index: number) => {
    setCurrent(index);
    setProgress(0);
  }, []);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % count);
    setProgress(0);
  }, [count]);

  const prev = useCallback(() => {
    setCurrent((p) => (p - 1 + count) % count);
    setProgress(0);
  }, [count]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setProgress((p) => {
        if (p + TICK_INCREMENT >= 100) {
          setCurrent((c) => (c + 1) % count);
          return 0;
        }
        return p + TICK_INCREMENT;
      });
    }, TICK_MS);
    return () => clearInterval(id);
  }, [paused, count]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 50) {
      if (delta < 0) next();
      else prev();
    }
    touchStartX.current = null;
  };

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setPaused(false);
        }
      }}
    >
      <div
        className="relative overflow-hidden rounded-xl"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        data-scroll-x
      >
        {/* Slides track */}
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {slides.map((slide) => (
            <Link
              key={slide.id}
              href={slide.href}
              className="block w-full shrink-0"
              aria-label={slide.title}
              data-interactive="true"
            >
              <div className="relative aspect-[16/7] w-full overflow-hidden sm:aspect-[16/6] lg:aspect-[16/5]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="h-full w-full object-cover"
                  draggable={false}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5 lg:p-6">
                  <div className="mb-1.5 flex items-center gap-2">
                    <span className={cn('rounded px-2 py-0.5 text-2xs font-semibold text-white', slide.categoryColor)}>
                      {slide.category}
                    </span>
                    <TrustBadge type={slide.trustBadge} size="sm" />
                  </div>
                  <h3 className="text-sm font-bold leading-tight text-white sm:text-base lg:text-lg">
                    {slide.title}
                  </h3>
                  {slide.teluguTitle && (
                    <p className="mt-0.5 font-telugu text-[11px] text-white/70 sm:text-xs">
                      {slide.teluguTitle}
                    </p>
                  )}
                  <p className="mt-1 hidden text-xs text-white/60 sm:block">
                    {slide.description}
                  </p>
                  <span className="mt-1.5 inline-flex items-center gap-1 text-2xs font-medium text-white/90">
                    View Details
                    <span aria-hidden>→</span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Progress indicators */}
        <div className="absolute bottom-2.5 right-3 z-10 flex items-center gap-1">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); goTo(i); }}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === current}
              className={cn(
                'h-1 overflow-hidden rounded-full transition-all duration-300',
                i === current ? 'w-6 bg-white/25' : 'w-1 bg-white/40 hover:bg-white/60'
              )}
            >
              {i === current && (
                <span
                  className="block h-full rounded-full bg-primary"
                  style={{ width: `${progress}%` }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
