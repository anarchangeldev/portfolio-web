'use client';
import { useEffect, useRef, useState } from 'react';
import type { AllStats } from '@/lib/articleStats';

type Event = { slug: string; type: 'view' } | { slug: string; type: 'react' | 'unreact'; reaction: string };

/** Without the numbers the page simply doesn't show them, so every failure ends as null. */
async function ask(event?: Event): Promise<AllStats | null> {
  try {
    const response = await fetch('/api/articles', {
      ...(event && { method: 'POST', body: JSON.stringify(event) }),
      signal: AbortSignal.timeout(6000),
    });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

/** Storage can be switched off in the browser; then the choice lasts only until the page is closed. */
function recall(storage: 'localStorage' | 'sessionStorage', key: string): string[] {
  try {
    const value = JSON.parse(window[storage].getItem(key) ?? '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function remember(storage: 'localStorage' | 'sessionStorage', key: string, value: string[]) {
  try {
    window[storage].setItem(key, JSON.stringify(value));
  } catch {}
}

const SEEN = 'articles-seen';
const mineOf = (slug: string) => `article-reactions:${slug}`;

/** One request for a visit: React runs effects twice in development. */
const visits = new Map<string, Promise<AllStats | null>>();

function visit(slug: string) {
  const seen = recall('sessionStorage', SEEN);
  if (!seen.includes(slug)) {
    remember('sessionStorage', SEEN, [...seen, slug]);
    const first = ask({ slug, type: 'view' }).finally(() => visits.delete(slug));
    visits.set(slug, first);
    return first;
  }
  return visits.get(slug) ?? ask();
}

export function useAllStats() {
  const [stats, setStats] = useState<AllStats | null>(null);
  useEffect(() => {
    let isGone = false;
    ask().then((all) => { if (!isGone) setStats(all); });
    return () => { isGone = true; };
  }, []);
  return stats;
}

/** The numbers of one article and the visitor's own reactions. Opening the article counts as a view, once per session. */
export function useArticleStats(slug: string) {
  const [stats, setStats] = useState<AllStats[string] | null>(null);
  const [mine, setMine] = useState<string[]>([]);
  const [hasFailed, setHasFailed] = useState(false);
  const isSaving = useRef(false);

  useEffect(() => {
    let isGone = false;
    visit(slug).then((all) => {
      if (isGone || !all?.[slug]) return;
      setMine(recall('localStorage', mineOf(slug)));
      setStats(all[slug]);
    });
    return () => { isGone = true; };
  }, [slug]);

  async function toggle(reaction: string) {
    if (!stats || isSaving.current) return;
    isSaving.current = true;
    const isOn = mine.includes(reaction);
    const next = isOn ? mine.filter((id) => id !== reaction) : [...mine, reaction];

    // shown right away, taken back when it can't be saved
    setHasFailed(false);
    setMine(next);
    setStats({ ...stats, reactions: { ...stats.reactions, [reaction]: Math.max(0, stats.reactions[reaction] + (isOn ? -1 : 1)) } });
    const all = await ask({ slug, type: isOn ? 'unreact' : 'react', reaction });
    if (all) remember('localStorage', mineOf(slug), next);
    else setMine(mine);
    setHasFailed(!all);
    setStats(all?.[slug] ?? stats);
    isSaving.current = false;
  }

  return { stats, mine, hasFailed, toggle };
}
