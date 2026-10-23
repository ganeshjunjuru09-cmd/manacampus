'use client';

import { useEffect, useState, useRef } from 'react';

const SPLASH_KEY = 'lokasathi-splash-shown';
const SPLASH_DURATION = 800;

export function SplashScreen({ onDone }: { onDone: () => void }) {
  const [fading, setFading] = useState(false);
  const [progress, setProgress] = useState(0);
  const doneRef = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const rafRef = useRef<ReturnType<typeof requestAnimationFrame> | null>(null);

  useEffect(() => {
    const addTimer = (fn: () => void, ms: number) => {
      const t = setTimeout(fn, ms);
      timers.current.push(t);
      return t;
    };

    // Progress animation
    const startProgress = () => {
      const startTime = performance.now();
      const animate = (now: number) => {
        const elapsed = now - startTime;
        const pct = Math.min(100, (elapsed / (SPLASH_DURATION - 200)) * 100);
        setProgress(pct);
        if (pct < 100) {
          rafRef.current = requestAnimationFrame(animate);
        }
      };
      rafRef.current = requestAnimationFrame(animate);
    };
    startProgress();

    addTimer(() => setFading(true), SPLASH_DURATION - 400);
    addTimer(() => {
      if (!doneRef.current) {
        doneRef.current = true;
        onDone();
      }
    }, SPLASH_DURATION);

    const activeTimers = timers.current;
    return () => {
      activeTimers.forEach((t) => clearTimeout(t));
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [onDone]);

  return (
    <div
      className={`fixed inset-0 z-[300] flex flex-col items-center justify-between overflow-hidden transition-opacity duration-400 ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
      style={{ backgroundColor: '#F5F8FC' }}
      aria-hidden={fading}
    >
      {/* Background accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full" style={{ backgroundColor: '#0879E8', opacity: 0.06 }} />
        <div className="absolute -left-20 top-1/3 h-56 w-56 rounded-full" style={{ backgroundColor: '#FFA500', opacity: 0.05 }} />
        <div className="absolute -bottom-32 right-1/4 h-80 w-80 rounded-full" style={{ backgroundColor: '#0B2F6B', opacity: 0.04 }} />
      </div>

      {/* Top spacer */}
      <div className="h-[12vh]" />

      {/* ManaCampus logo */}
      <div className="relative flex flex-col items-center px-6 text-center">
        <img
          src="/android/res/drawable-land-hdpi/file_0000000050e88211be18a6fa5dbe8cbd.png"
          alt="ManaCampus — Learn, Grow, Belong"
          className="h-auto w-[min(82vw,22rem)] object-contain"
        />

        {/* Supporting text */}
        <p className="mt-4 text-[13px] font-medium" style={{ color: '#152238', opacity: 0.6 }}>
          Building a Brighter Tomorrow
        </p>
      </div>

      {/* Bottom: campus illustration + loading bar */}
      <div className="relative flex w-full flex-col items-center pb-[max(2rem,env(safe-area-inset-bottom))]">
        {/* Campus building illustration */}
        <svg viewBox="0 0 280 80" fill="none" className="mb-5 h-16 w-auto opacity-30" xmlns="http://www.w3.org/2000/svg">
          {/* Left building */}
          <rect x="30" y="30" width="40" height="48" rx="3" fill="#0B2F6B" />
          <rect x="38" y="38" width="6" height="6" rx="1" fill="#F5F8FC" />
          <rect x="48" y="38" width="6" height="6" rx="1" fill="#F5F8FC" />
          <rect x="58" y="38" width="6" height="6" rx="1" fill="#F5F8FC" />
          <rect x="38" y="50" width="6" height="6" rx="1" fill="#F5F8FC" />
          <rect x="48" y="50" width="6" height="6" rx="1" fill="#F5F8FC" />
          <rect x="58" y="50" width="6" height="6" rx="1" fill="#F5F8FC" />
          {/* Center building (tall) */}
          <rect x="100" y="15" width="50" height="63" rx="3" fill="#0879E8" />
          <path d="M100 15l25-12 25 12" stroke="#0879E8" strokeWidth="2.5" strokeLinejoin="round" fill="none" />
          <rect x="110" y="24" width="7" height="7" rx="1" fill="#F5F8FC" />
          <rect x="122" y="24" width="7" height="7" rx="1" fill="#F5F8FC" />
          <rect x="134" y="24" width="7" height="7" rx="1" fill="#F5F8FC" />
          <rect x="110" y="38" width="7" height="7" rx="1" fill="#F5F8FC" />
          <rect x="122" y="38" width="7" height="7" rx="1" fill="#F5F8FC" />
          <rect x="134" y="38" width="7" height="7" rx="1" fill="#F5F8FC" />
          <rect x="110" y="52" width="7" height="7" rx="1" fill="#F5F8FC" />
          <rect x="122" y="52" width="7" height="7" rx="1" fill="#F5F8FC" />
          <rect x="134" y="52" width="7" height="7" rx="1" fill="#F5F8FC" />
          {/* Right building */}
          <rect x="180" y="25" width="45" height="53" rx="3" fill="#0B2F6B" />
          <rect x="188" y="33" width="6" height="6" rx="1" fill="#F5F8FC" />
          <rect x="198" y="33" width="6" height="6" rx="1" fill="#F5F8FC" />
          <rect x="208" y="33" width="6" height="6" rx="1" fill="#F5F8FC" />
          <rect x="188" y="45" width="6" height="6" rx="1" fill="#F5F8FC" />
          <rect x="198" y="45" width="6" height="6" rx="1" fill="#F5F8FC" />
          <rect x="208" y="45" width="6" height="6" rx="1" fill="#F5F8FC" />
          <rect x="188" y="57" width="6" height="6" rx="1" fill="#F5F8FC" />
          <rect x="198" y="57" width="6" height="6" rx="1" fill="#F5F8FC" />
          <rect x="208" y="57" width="6" height="6" rx="1" fill="#F5F8FC" />
          {/* Trees */}
          <circle cx="85" cy="65" r="8" fill="#0879E8" opacity="0.5" />
          <rect x="83" y="65" width="4" height="13" fill="#0B2F6B" opacity="0.5" />
          <circle cx="160" cy="65" r="7" fill="#FFA500" opacity="0.4" />
          <rect x="158" y="65" width="4" height="13" fill="#0B2F6B" opacity="0.5" />
          {/* Ground line */}
          <rect x="10" y="76" width="260" height="2" rx="1" fill="#0B2F6B" opacity="0.15" />
        </svg>

        {/* Loading bar */}
        <div className="h-1 w-32 overflow-hidden rounded-full" style={{ backgroundColor: '#0B2F6B', opacity: 0.1 }}>
          <div
            className="h-full rounded-full transition-[width] duration-100 ease-linear"
            style={{ width: `${progress}%`, backgroundColor: '#0879E8' }}
          />
        </div>
      </div>
    </div>
  );
}

export function shouldSkipSplash(): boolean {
  try {
    return Boolean(sessionStorage.getItem(SPLASH_KEY));
  } catch {
    return false;
  }
}

export function markSplashShown() {
  try {
    sessionStorage.setItem(SPLASH_KEY, '1');
  } catch {
    // ignore
  }
}
