'use client';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Locale, locales, defaultLocale } from '@/lib/locales';
import { Translations, translations } from '@/lib/translations';

interface LocaleContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Translations;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: defaultLocale,
  setLocale: () => {},
  t: translations[defaultLocale],
});

interface LocaleProviderProps {
  children: ReactNode;
  /** Initial locale from server-side flag evaluation (falls back to defaultLocale) */
  initialLocale?: string;
}

export function LocaleProvider({ children, initialLocale }: LocaleProviderProps) {
  // Use the flag value as initial state if it's a valid locale, otherwise fall back
  const resolvedInitial =
    initialLocale && locales.some((l) => l.id === initialLocale)
      ? (initialLocale as Locale)
      : defaultLocale;

  const [locale, setLocaleState] = useState<Locale>(resolvedInitial);

  // Sync from localStorage on mount — overrides flag value if user has a saved preference
  useEffect(() => {
    try {
      const saved = localStorage.getItem('locale') as Locale | null;
      if (saved && locales.some((l) => l.id === saved)) {
        setLocaleState(saved); // eslint-disable-line react-hooks/set-state-in-effect
        document.documentElement.lang = saved;
      }
    } catch {
      // localStorage not available
    }
  }, []);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    try {
      localStorage.setItem('locale', l);
    } catch {
      // ignore
    }
    document.documentElement.lang = l;
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t: translations[locale] }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
