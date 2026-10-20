'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

export type LanguageCode = 'en' | 'te' | 'hi';

interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  t: (key: string) => string;
}

const STORAGE_KEY = 'lokasathi-language';

const translations: Record<LanguageCode, Record<string, string>> = {
  en: {
    home: 'Home',
    feeds: 'Feeds',
    volunteer: 'Volunteer',
    discover: 'Discover',
    community: 'Community',
    nearby: 'Nearby',
    more: 'More',
    search: 'Search',
    create: 'Create',
    live: 'Live',
    back: 'Back',
  },
  te: {
    home: 'హోమ్',
    feeds: 'ఫీడ్స్',
    volunteer: 'వాలంటీర్',
    discover: 'డిస్కవర్',
    community: 'కమ్యూనిటీ',
    nearby: 'సమీపంలో',
    more: 'మరిన్ని',
    search: 'శోధన',
    create: 'క్రియేట్',
    live: 'లైవ్',
    back: 'వెనుకకు',
  },
  hi: {
    home: 'होम',
    feeds: 'फ़ीड्स',
    volunteer: 'वॉलंटियर',
    discover: 'डिस्कवर',
    community: 'कम्युनिटी',
    nearby: 'पास में',
    more: 'अधिक',
    search: 'खोज',
    create: 'क्रिएट',
    live: 'लाइव',
    back: 'वापस',
  },
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LanguageCode>('en');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'te' || saved === 'hi') {
        setLangState(saved);
      }
    } catch {
      // ignore
    }
  }, []);

  const setLang = useCallback((next: LanguageCode) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    if (lang === 'te') {
      html.classList.add('font-telugu');
    } else {
      html.classList.remove('font-telugu');
    }
  }, [lang]);

  const t = useCallback(
    (key: string) => {
      return translations[lang][key] ?? translations.en[key] ?? key;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
