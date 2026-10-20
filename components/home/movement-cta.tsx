'use client';

import { Users, ArrowRight } from 'lucide-react';
import { useWelcomeLogin } from '@/components/entry/welcome-login-provider';

export function MovementCta() {
  const { openWelcomeLogin } = useWelcomeLogin();

  return (
    <section className="bg-card/40">
      <div className="mx-auto max-w-screen-xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-primary px-6 py-10 text-center sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-secondary/20 blur-3xl" />
            <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-accent/15 blur-3xl" />
          </div>

          <div className="relative flex flex-col items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
              <Users className="h-7 w-7 text-white" />
            </span>
            <h2 className="text-xl font-bold text-white sm:text-2xl lg:text-3xl">
              Be Part of ManaCampus
            </h2>
            <p className="font-telugu text-sm text-white/70">
              లోకసాథిలో భాగం అవ్వండి
            </p>
            <p className="max-w-xl text-sm text-white/80 sm:text-base">
              Discover, connect and contribute to your community.
            </p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <a
                href="/discover"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-2.5 text-sm font-semibold text-primary transition hover:bg-white/90 hover:gap-3"
              >
                Explore
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={openWelcomeLogin}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/5 px-6 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/10"
              >
                Join ManaCampus
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
