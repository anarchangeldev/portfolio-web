'use client';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { defaultTheme, ThemeName, themes } from '@/lib/themes';

interface ThemeContextValue {
  theme: ThemeName;
  setTheme: (t: ThemeName) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: defaultTheme,
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeName>(defaultTheme);

  // Sync initial state from localStorage on mount — intentional SSR hydration pattern
  useEffect(() => {
    try {
      const saved = localStorage.getItem('theme') as ThemeName | null;
      if (saved && themes.some((t) => t.id === saved)) {
        setThemeState(saved); // eslint-disable-line react-hooks/set-state-in-effect
      }
    } catch {
      // localStorage not available
    }
  }, []);

  const setTheme = (t: ThemeName) => {
    setThemeState(t);
    try {
      localStorage.setItem('theme', t);
    } catch {
      // ignore
    }
    document.documentElement.setAttribute('data-theme', t);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
