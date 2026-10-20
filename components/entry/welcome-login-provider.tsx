'use client';

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { WelcomeScreen } from '@/components/entry/welcome-screen';

interface WelcomeLoginContextValue {
  openWelcomeLogin: () => void;
  closeWelcomeLogin: () => void;
}

const WelcomeLoginContext = createContext<WelcomeLoginContextValue | null>(null);

export function WelcomeLoginProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openWelcomeLogin = useCallback(() => setIsOpen(true), []);
  const closeWelcomeLogin = useCallback(() => setIsOpen(false), []);

  return (
    <WelcomeLoginContext.Provider value={{ openWelcomeLogin, closeWelcomeLogin }}>
      {children}
      {isOpen && <WelcomeScreen onClose={closeWelcomeLogin} />}
    </WelcomeLoginContext.Provider>
  );
}

export function useWelcomeLogin() {
  const ctx = useContext(WelcomeLoginContext);
  if (!ctx) throw new Error('useWelcomeLogin must be used within WelcomeLoginProvider');
  return ctx;
}
