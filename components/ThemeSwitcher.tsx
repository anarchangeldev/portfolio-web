'use client';
import { useState, useRef, useEffect } from 'react';
import { useTheme } from './ThemeProvider';
import { themes } from '@/lib/themes';

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const current = themes.find((t) => t.id === theme) ?? themes[0];

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 px-2 py-1 border border-[var(--border)] hover:border-[var(--primary)] text-[var(--muted)] hover:text-[var(--primary)] transition-colors text-xs font-mono"
        aria-label="Switch color theme"
      >
        <span
          className="inline-block w-2 h-2 rounded-full"
          style={{ backgroundColor: current.preview }}
        />
        <span>{current.label.toLowerCase()}</span>
        <span className="opacity-60">{open ? '▴' : '▾'}</span>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1 border border-[var(--border)] bg-[var(--surface)] z-50 min-w-[120px]">
          {themes.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setTheme(t.id);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-2 px-3 py-1.5 text-xs font-mono hover:bg-[var(--border)] transition-colors ${
                t.id === theme
                  ? 'text-[var(--primary)]'
                  : 'text-[var(--muted)] hover:text-[var(--secondary)]'
              }`}
            >
              <span
                className="inline-block w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: t.preview }}
              />
              {t.label.toLowerCase()}
              {t.id === theme && <span className="ml-auto opacity-60">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
