'use client';

import { useState, useCallback, useEffect, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { SplashScreen, shouldSkipSplash, markSplashShown } from '@/components/entry/splash-screen';
import { WelcomeScreen } from '@/components/entry/welcome-screen';
import { OnboardingFlow } from '@/components/entry/onboarding-flow';

type Phase = 'splash' | 'welcome' | 'done';

export function EntryFlow({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { state } = useAuth();
  const [phase, setPhase] = useState<Phase>('splash');
  const [hydrated, setHydrated] = useState(false);

  const isAdminRoute = pathname?.startsWith('/admin') ?? false;
  const showOnboarding =
    !isAdminRoute &&
    phase === 'done' &&
    state.status === 'profile-complete' &&
    Boolean(state.profile && !state.profile.onboardingCompleted);

  useEffect(() => {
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
  }, [state.status, isAdminRoute]);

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
    if (phase === 'done' && !showOnboarding) {
      document.body.style.overflowY = 'auto';
      document.body.style.overflowX = 'hidden';
    } else {
      document.body.style.overflowY = 'hidden';
    }
    return () => {
      document.body.style.overflowY = 'auto';
      document.body.style.overflowX = 'hidden';
    };
  }, [phase, showOnboarding]);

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
