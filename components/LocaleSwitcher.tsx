'use client';
import { useLocale } from './LocaleProvider';
import { locales } from '@/lib/locales';

export function LocaleSwitcher() {
  const { locale, setLocale } = useLocale();

  return (
    <div className="flex items-center font-mono text-xs">
      {locales.map((l, i) => (
        <button
          key={l.id}
          onClick={() => setLocale(l.id)}
          aria-pressed={l.id === locale}
          aria-label={`Switch language to ${l.label}`}
          className={`px-1.5 py-1 transition-colors ${
            l.id === locale
              ? 'text-[var(--primary)]'
              : 'text-[var(--muted)] hover:text-[var(--secondary)]'
          } ${i > 0 ? 'border-l border-[var(--border)]' : ''}`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
