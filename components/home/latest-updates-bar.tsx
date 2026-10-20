'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { X, Megaphone } from 'lucide-react';

interface TickerItem {
  id: string;
  label: string;
  href: string;
}

const tickerItems: TickerItem[] = [
  { id: 'eamcet', label: 'AP EAMCET Counselling registration started', href: '/students#admissions' },
  { id: 'scholarship', label: 'New scholarship announced for students', href: '/students#scholarships' },
  { id: 'internship', label: 'New internship opportunity available', href: '/opportunities#jobs' },
  { id: 'camp', label: 'Blood donation camp this Sunday', href: '/services/blood-donation' },
  { id: 'counselling', label: 'Counselling simulation now available — try it out', href: '/student/counselling' },
];

const DISMISS_KEY = 'lokasathi-updates-bar-dismissed';

export function LatestUpdatesBar() {
  const [current, setCurrent] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(DISMISS_KEY);
      if (stored === '1') setDismissed(true);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (dismissed) return;
    const timer = window.setInterval(() => {
      setCurrent((v) => (v + 1) % tickerItems.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [dismissed]);

  if (dismissed) return null;

  const item = tickerItems[current];

  return (
    <div className="ls-updates-bar">
      <span className="ls-updates-bar-icon-wrap">
        <Megaphone className="ls-updates-bar-icon" />
      </span>
      <Link href={item.href} className="ls-updates-bar-link" aria-label={item.label}>
        <span key={item.id} className="ls-updates-bar-text">
          {item.label}
        </span>
      </Link>
      <button
        type="button"
        onClick={() => {
          setDismissed(true);
          try {
            sessionStorage.setItem(DISMISS_KEY, '1');
          } catch {
            // ignore
          }
        }}
        className="ls-updates-bar-close"
        aria-label="Dismiss updates bar"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
