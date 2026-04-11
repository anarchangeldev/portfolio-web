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

  // Sync locale on mount. Priority:
  //  1. localStorage (explicit user choice)
  //  2. locale-hint cookie (set by proxy.ts from X-Vercel-IP-Country)
  //  3. navigator.language (browser locale, covers localhost/non-Vercel)
  //  4. initialLocale from Vercel flag (already set as initial state)
  useEffect(() => {
    try {
      const saved = localStorage.getItem('locale') as Locale | null;
      if (saved && locales.some((l) => l.id === saved)) {
        setLocaleState(saved); // eslint-disable-line react-hooks/set-state-in-effect
        document.documentElement.lang = saved;
        return;
      }
    } catch {
      // localStorage not available
    }

    // Check locale-hint cookie (written by proxy.ts for CZ visitors)
    try {
      const cookieHint = document.cookie
        .split(';')
        .map((c) => c.trim())
        .find((c) => c.startsWith('locale-hint='))
        ?.split('=')[1] as Locale | undefined;
      if (cookieHint && locales.some((l) => l.id === cookieHint)) {
        setLocaleState(cookieHint);
        document.documentElement.lang = cookieHint;
        return;
      }
    } catch {
      // cookies not accessible
    }

    // Fall back to browser language (works on localhost / non-Vercel)
    try {
      if (navigator.language.startsWith('cs')) {
        setLocaleState('cs');
        document.documentElement.lang = 'cs';
      }
    } catch {
      // navigator not available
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
