'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Scrolls to the URL hash anchor after client-side navigation.
 * Needed because Next.js App Router resets scroll on route change, so
 * navigating from e.g. /projects to /#contact lands at the top without this.
 */
export function HashScroller() {
  const pathname = usePathname();

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    // Small delay so client components have time to mount before we query the DOM
    const timer = setTimeout(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}
