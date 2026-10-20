'use client';

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';

interface HapticsSettings {
  swipeVibration: boolean;
  setSwipeVibration: (v: boolean) => void;
}

const HapticsSettingsContext = createContext<HapticsSettings>({
  swipeVibration: true,
  setSwipeVibration: () => {},
});

export function HapticsSettingsProvider({ children }: { children: ReactNode }) {
  const [swipeVibration, setSwipeVibrationState] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('ls-swipe-vibration');
      if (stored !== null) setSwipeVibrationState(stored === 'true');
    } catch {
      // ignore
    }
  }, []);

  const setSwipeVibration = useCallback((v: boolean) => {
    setSwipeVibrationState(v);
    try {
      localStorage.setItem('ls-swipe-vibration', String(v));
    } catch {
      // ignore
    }
  }, []);

  return (
    <HapticsSettingsContext.Provider value={{ swipeVibration, setSwipeVibration }}>
      {children}
    </HapticsSettingsContext.Provider>
  );
}

export function useHapticsSettings() {
  return useContext(HapticsSettingsContext);
}
