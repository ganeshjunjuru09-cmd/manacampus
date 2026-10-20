'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, X, Send } from 'lucide-react';
import { cn } from '@/lib/utils';

export function LokacoreWelcomePanel() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem('lokacore-welcome-dismissed');
    if (!dismissed) {
      const t = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(t);
    }
  }, []);

  const dismiss = () => {
    setVisible(false);
    sessionStorage.setItem('lokacore-welcome-dismissed', '1');
  };

  if (!visible) return null;

  return (
    <div
      className={cn(
        'fixed bottom-20 right-4 z-40 w-72 animate-in slide-in-from-bottom-4 duration-500',
        'lg:bottom-6 lg:right-24'
      )}
    >
      <div className="relative rounded-lg border border-border bg-card shadow-xl">
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close welcome"
          className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded text-muted-foreground transition hover:bg-muted hover:text-foreground"
        >
          <X className="h-3.5 w-3.5" />
        </button>

        <div className="p-4">
          <div className="mb-2 flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">
                Namaste 👋 I&apos;m LokaCore
              </p>
              <p className="font-telugu text-2xs text-primary/70">నమస్తే 👋 నేను లోకాకోర్</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Tell me what you need, and I&apos;ll help you find the right ManaCampus resource.
          </p>
          <p className="mt-1 font-telugu text-2xs text-muted-foreground">
            మీకు కావలసింది చెప్పండి, సరైన వనరు కనుగొనడానికి సహాయం చేస్తాను.
          </p>
          <Link
            href="/ai"
            onClick={dismiss}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition hover:bg-primary/90"
          >
            <Send className="h-3 w-3" />
            Ask LokaCore
          </Link>
        </div>
      </div>
    </div>
  );
}
