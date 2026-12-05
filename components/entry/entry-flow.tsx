'use client';

import { useState, useCallback, useEffect, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { lockScroll, unlockScroll, releaseStaleOverlayLocks } from '@/lib/scroll-lock';
import { SplashScreen, shouldSkipSplash, markSplashShown } from '@/components/entry/splash-screen';
import { WelcomeScreen } from '@/components/entry/welcome-screen';
import { OnboardingFlow } from '@/components/entry/onboarding-flow';

type Phase = 'splash' | 'welcome' | 'done';

export function EntryFlow({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { state, authReady } = useAuth();
  const [phase, setPhase] = useState<Phase>('splash');
  const [hydrated, setHydrated] = useState(false);

  const isAdminRoute = pathname?.startsWith('/admin') ?? false;
  const showOnboarding =
    !isAdminRoute &&
    phase === 'done' &&
    state.status === 'profile-complete' &&
    Boolean(state.profile && !state.profile.onboardingCompleted);

  // Hold the blank loading state until session restoration finishes so a
  // signed-in user is never briefly shown the welcome/login screen.
  useEffect(() => {
    if (!authReady) return;

    if (isAdminRoute) {
      setPhase('done');
      setHydrated(true);
      return;
    }

    const skipSplash = shouldSkipSplash();
    const isLoggedIn = state.status !== 'logged-out';

    if (skipSplash) {
      if (isLoggedIn) {
        setPhase('done');
      } else {
        setPhase('welcome');
      }
    } else {
      setPhase('splash');
    }
    setHydrated(true);
  }, [state.status, isAdminRoute, authReady]);

  const handleSplashDone = useCallback(() => {
    markSplashShown();
    const isLoggedIn = state.status !== 'logged-out';
    if (isLoggedIn) {
      setPhase('done');
    } else {
      setPhase('welcome');
    }
  }, [state.status]);

  useEffect(() => {
    const key = 'entry-flow';
    if (phase === 'done' && !showOnboarding) {
      unlockScroll(key);
    } else {
      lockScroll(key);
    }
    return () => unlockScroll(key);
  }, [phase, showOnboarding]);

  // Route changes can unmount an open dialog without its exit animation
  // running, leaving Radix's scroll lock on the body. Releasing stale overlay
  // locks after navigation restores scrolling on the new page.
  useEffect(() => {
    releaseStaleOverlayLocks();
  }, [pathname]);

  if (!hydrated) {
    return null;
  }

  if (isAdminRoute) {
    return <>{children}</>;
  }

  if (showOnboarding) {
    return <OnboardingFlow />;
  }

  if (phase === 'splash') {
    return <SplashScreen onDone={handleSplashDone} />;
  }

  if (phase === 'welcome') {
    return <WelcomeScreen />;
  }

  return <>{children}</>;
}
