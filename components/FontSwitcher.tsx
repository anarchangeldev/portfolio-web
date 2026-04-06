'use client';
import { useState, useRef, useEffect } from 'react';
import { fonts } from '@/lib/fonts';
import { useFont } from './FontProvider';

export function FontSwitcher() {
  const { font, setFont } = useFont();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="px-2 py-1 text-xs text-[var(--muted)] hover:text-[var(--primary)] transition-colors"
        title="Font"
        aria-label="Font switcher"
      >
        Aa▾
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1 border border-[var(--border)] bg-[var(--surface)] min-w-[168px] z-50">
          {fonts.map((f) => (
            <button
              key={f.id}
              onClick={() => { setFont(f.id); setOpen(false); }}
              className="w-full text-left px-4 py-2 text-xs text-[var(--muted)] hover:text-[var(--primary)] hover:bg-[var(--bg)] transition-colors flex items-center gap-2"
            >
              <span className="text-[var(--primary)] w-3">{font === f.id ? '✓' : ''}</span>
              {f.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
