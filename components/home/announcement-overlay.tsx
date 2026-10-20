'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, ArrowRight, AlertCircle, Info } from 'lucide-react';
import { homeAnnouncements, type HomeAnnouncement } from '@/lib/home-data';

const DISMISS_PREFIX = 'lokasathi-ann-dismissed-';

export function AnnouncementOverlay() {
  const [active, setActive] = useState<HomeAnnouncement | null>(null);

  useEffect(() => {
    let dismissed = true;
    try {
      dismissed = Boolean(sessionStorage.getItem(DISMISS_PREFIX + homeAnnouncements[0]?.id));
    } catch {
      dismissed = false;
    }
    if (!dismissed && homeAnnouncements[0]) {
      const t = setTimeout(() => setActive(homeAnnouncements[0]), 3500);
      return () => clearTimeout(t);
    }
    return undefined;
  }, []);

  const handleDismiss = () => {
    if (!active) return;
    try {
      sessionStorage.setItem(DISMISS_PREFIX + active.id, '1');
    } catch {
      // ignore
    }
    setActive(null);
  };

  if (!active) return null;

  const hasImage = Boolean(active.image);
  const isLargeImage = hasImage && active.largeImage === true;
  const isUrgent = active.urgent === true;
  const hasCta = Boolean(active.ctaLabel && active.ctaHref);

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-in fade-in duration-300">
      {isLargeImage ? (
        <div className="relative flex max-h-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-card shadow-2xl animate-in zoom-in-95 duration-300">
          <button
            type="button"
            onClick={handleDismiss}
            className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white transition hover:bg-black/60"
            aria-label="Close announcement"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="flex-1 overflow-y-auto">
            {active.image && (
              <div className="w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={active.image}
                  alt={active.title}
                  className="h-auto w-full object-contain"
                />
              </div>
            )}
            <div className="p-5 sm:p-6">
              <div className="mb-2 flex items-center gap-2">
                {isUrgent && (
                  <span className="inline-flex items-center gap-1 rounded bg-destructive/10 px-2 py-0.5 text-xs font-semibold text-destructive">
                    <AlertCircle className="h-3 w-3" />
                    Urgent
                  </span>
                )}
                <span className="rounded bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                  {active.category}
                </span>
              </div>
              <h3 className="text-lg font-bold text-foreground sm:text-xl">
                {active.title}
              </h3>
              {active.description && (
                <p className="mt-2 text-sm text-muted-foreground">
                  {active.description}
                </p>
              )}
              {hasCta && (
                <Link
                  href={active.ctaHref!}
                  onClick={handleDismiss}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 hover:gap-3"
                >
                  {active.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div
          className={`relative w-full overflow-hidden rounded-xl bg-card shadow-2xl animate-in zoom-in-95 duration-300 ${
            hasImage ? 'max-w-lg' : 'max-w-md'
          }`}
        >
          <button
            type="button"
            onClick={handleDismiss}
            className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
            aria-label="Close announcement"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="flex flex-col sm:flex-row">
            {hasImage && (
              <div className="h-32 w-full shrink-0 overflow-hidden sm:h-auto sm:w-32">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={active.image!}
                  alt={active.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <div className="flex-1 p-5">
              <div className="mb-2 flex items-center gap-2">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                    isUrgent
                      ? 'bg-destructive/10 text-destructive'
                      : 'bg-primary/10 text-primary'
                  }`}
                >
                  {isUrgent ? (
                    <AlertCircle className="h-4 w-4" />
                  ) : (
                    <Info className="h-4 w-4" />
                  )}
                </span>
                <span className="text-xs font-medium text-muted-foreground">
                  {active.category}
                </span>
              </div>
              <h3 className="pr-6 text-base font-bold text-foreground">
                {active.title}
              </h3>
              {active.description && (
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {active.description}
                </p>
              )}
              {hasCta && (
                <Link
                  href={active.ctaHref!}
                  onClick={handleDismiss}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition hover:gap-2.5"
                >
                  {active.ctaLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
