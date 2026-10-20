'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, Heart } from 'lucide-react';

const DISMISS_KEY = 'lokasathi-volunteer-cta-dismissed';

export function VolunteerCTA() {
  const [dismissed, setDismissed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem(DISMISS_KEY);
      if (stored === 'true') setDismissed(true);
    } catch {
      // ignore
    }
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(DISMISS_KEY, 'true');
    } catch {
      // ignore
    }
  };

  if (!mounted || dismissed) return null;

  return (
    <div className="ls-volunteer-cta-inline" data-interactive="true">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
          <Heart className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-foreground">Be a Volunteer</p>
          <p className="text-2xs text-muted-foreground">Small actions create big change</p>
        </div>
        <Link
          href="/volunteer/opportunities"
          className="ls-volunteer-cta-btn"
        >
          Join Now
        </Link>
      </div>
      <button
        type="button"
        onClick={handleDismiss}
        className="ls-volunteer-cta-dismiss"
        aria-label="Dismiss"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
