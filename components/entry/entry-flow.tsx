'use client';

import { useState, useCallback, useEffect, type ReactNode } from 'react';
import { useAuth } from '@/lib/auth-context';
import { SplashScreen, shouldSkipSplash, markSplashShown } from '@/components/entry/splash-screen';
import { WelcomeScreen } from '@/components/entry/welcome-screen';

type Phase = 'splash' | 'welcome' | 'done';

export function EntryFlow({ children }: { children: ReactNode }) {
  const { state } = useAuth();
  const [phase, setPhase] = useState<Phase>('splash');
  const [hydrated, setHydrated] = useState(false);

  // Login is mandatory. The only way past the welcome screen is a successful
  // OTP verification against a code stored in the database. There is no skip
  // and no guest browsing.
  useEffect(() => {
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
  }, [state.status]);

  const handleSplashDone = useCallback(() => {
    markSplashShown();
    const isLoggedIn = state.status !== 'logged-out';
    if (isLoggedIn) {
      setPhase('done');
    } else {
      setPhase('welcome');
    }
  }, [state.status]);

  // Lock body scroll during splash and welcome
  useEffect(() => {
    if (phase === 'done') {
      document.body.style.overflow = '';
    } else {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [phase]);

  if (!hydrated) {
    return null;
  }

  if (phase === 'splash') {
    return <SplashScreen onDone={handleSplashDone} />;
  }

  if (phase === 'welcome') {
    return <WelcomeScreen />;
  }

  return <>{children}</>;
}
