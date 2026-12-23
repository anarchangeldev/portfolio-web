'use client';
import { useSyncExternalStore } from 'react';
import { useLocale } from '@/components/LocaleProvider';
import type { Text } from '@/config/site';

/** Returns a function that picks the current language from a `{ cs, en }` text. */
export function useText() {
  const { locale } = useLocale();
  return (text: Text) => text[locale];
}

const QUERY = '(prefers-reduced-motion: reduce)';

export function useCalm() {
  return useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(QUERY);
      media.addEventListener('change', notify);
      return () => media.removeEventListener('change', notify);
    },
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
