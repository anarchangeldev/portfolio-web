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

interface ThemeProviderProps {
  children: ReactNode;
  /** Initial theme from server-side flag evaluation (falls back to defaultTheme) */
  initialTheme?: string;
}

export function ThemeProvider({ children, initialTheme }: ThemeProviderProps) {
  // Use the flag value as initial state if it's a valid theme, otherwise fall back
  const resolvedInitial =
    initialTheme && themes.some((t) => t.id === initialTheme)
      ? (initialTheme as ThemeName)
      : defaultTheme;

  const [theme, setThemeState] = useState<ThemeName>(resolvedInitial);

  // Sync from localStorage on mount — overrides flag value if user has a saved preference
  useEffect(() => {
    try {
      const saved = localStorage.getItem('theme') as ThemeName | null;
      if (saved && themes.some((t) => t.id === saved)) {
        setThemeState(saved); // eslint-disable-line react-hooks/set-state-in-effect
        document.documentElement.setAttribute('data-theme', saved);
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
