'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { type FontName, defaultFont } from '@/lib/fonts';

type FontCtx = { font: FontName; setFont: (f: FontName) => void };
const FontContext = createContext<FontCtx>({ font: defaultFont, setFont: () => {} });
export const useFont = () => useContext(FontContext);

export function FontProvider({ children }: { children: React.ReactNode }) {
  const [font, setFontState] = useState<FontName>(defaultFont);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('font') as FontName | null;
      if (stored) {
        setFontState(stored);
        document.documentElement.setAttribute('data-font', stored);
      }
    } catch {}
  }, []);

  const setFont = (f: FontName) => {
    setFontState(f);
    document.documentElement.setAttribute('data-font', f);
    try { localStorage.setItem('font', f); } catch {}
  };

  return (
    <FontContext.Provider value={{ font, setFont }}>
      {children}
    </FontContext.Provider>
  );
}
