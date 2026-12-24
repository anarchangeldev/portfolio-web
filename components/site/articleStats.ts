'use client';
import { useEffect, useRef, useState } from 'react';
import type { Emoji, Reaction, Refusal, Stats } from '@/lib/articleStats';

type Event = { slug: string; type: 'view' } | { slug: string; type: 'react' | 'unreact'; reaction: string };
type Problem = Refusal | 'notSaved';

/** Without the numbers the page simply doesn't show them, so every failure ends as a problem and never as an exception. */
async function ask<T>(query: string, event?: Event): Promise<T | Problem> {
  try {
    const response = await fetch(`/api/articles${query}`, {
      ...(event && { method: 'POST', body: JSON.stringify(event) }),
      signal: AbortSignal.timeout(6000),
    });
    const body = await response.json();
    if (response.ok) return body;
    return body.error === 'full' || body.error === 'enough' ? body.error : 'notSaved';
  } catch {
    return 'notSaved';
  }
}

/** Storage can be switched off in the browser; then the choice lasts only until the page is closed. */
export function recall(storage: 'localStorage' | 'sessionStorage', key: string): string[] {
  try {
    const value = JSON.parse(window[storage].getItem(key) ?? '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function remember(storage: 'localStorage' | 'sessionStorage', key: string, value: string[]) {
  try {
    window[storage].setItem(key, JSON.stringify(value));
  } catch {}
}

const SEEN = 'articles-seen';
const mineOf = (slug: string) => `article-reactions:${slug}`;

/** One request for a visit: React runs effects twice in development. */
const visits = new Map<string, Promise<Stats | Problem>>();

function visit(slug: string) {
  const seen = recall('sessionStorage', SEEN);
  if (!seen.includes(slug)) {
    remember('sessionStorage', SEEN, [...seen, slug]);
    const first = ask<Stats>('', { slug, type: 'view' }).finally(() => visits.delete(slug));
    visits.set(slug, first);
    return first;
  }
  return visits.get(slug) ?? ask<Stats>(`?article=${slug}`);
}

export function useAllViews() {
  const [views, setViews] = useState<Record<string, number> | null>(null);
  useEffect(() => {
    let isGone = false;
    ask<Record<string, number>>('').then((all) => { if (!isGone && typeof all !== 'string') setViews(all); });
    return () => { isGone = true; };
  }, []);
  return views;
}

export interface Counters { views: number; reactions: Reaction[]; mine: string[] }

/** Reactions already on the screen stay where they are, new ones go to the end. */
function inPlace(shown: Reaction[], fresh: Reaction[]) {
  const kept = shown.flatMap(({ id }) => fresh.filter((reaction) => reaction.id === id));
  return [...kept, ...fresh.filter(({ id }) => !shown.some((reaction) => reaction.id === id))];
}

function flip({ views, reactions, mine }: Counters, emoji: Emoji, isOn: boolean): Counters {
  const isThere = reactions.some(({ id }) => id === emoji.id);
  const all = isThere || !isOn ? reactions : [...reactions, { ...emoji, count: 0 }];
  return {
    views,
    reactions: all.map((reaction) => (reaction.id === emoji.id ? { ...reaction, count: reaction.count + (isOn ? 1 : -1) } : reaction)).filter(({ count }) => count > 0),
    mine: isOn ? [...mine, emoji.id] : mine.filter((id) => id !== emoji.id),
  };
}

/** The numbers of one article and the visitor's own reactions. Opening the article counts as a view, once per session. */
export function useArticleStats(slug: string) {
  const [counters, setCounters] = useState<Counters | null>(null);
  const [problem, setProblem] = useState<Problem | null>(null);
  // what the next click starts from, even before the page is drawn again
  const latest = useRef<Counters | null>(null);
  const queue = useRef(Promise.resolve());
  const waiting = useRef(0);

  function show(next: Counters) {
    latest.current = next;
    setCounters(next);
  }

  useEffect(() => {
    let isGone = false;
    visit(slug).then((stats) => {
      if (isGone || typeof stats === 'string') return;
      // a reaction nobody has any more can't be mine
      const mine = recall('localStorage', mineOf(slug)).filter((id) => stats.reactions.some((reaction) => reaction.id === id));
      show({ ...stats, mine });
    });
    return () => { isGone = true; };
  }, [slug]);

  /** Shown right away and saved one after another; what can't be saved is taken back. */
  function toggle({ id, emoji, name }: Emoji) {
    if (!latest.current) return;
    const isOn = !latest.current.mine.includes(id);
    show(flip(latest.current, { id, emoji, name }, isOn));
    setProblem(null);
    waiting.current++;

    queue.current = queue.current.then(async () => {
      const result = await ask<Stats>('', { slug, type: isOn ? 'react' : 'unreact', reaction: id });
      waiting.current--;
      if (typeof result === 'string') {
        show(flip(latest.current!, { id, emoji, name }, !isOn));
        setProblem(result);
      } else if (!waiting.current) {
        show({ ...latest.current!, views: result.views, reactions: inPlace(latest.current!.reactions, result.reactions) });
      }
      remember('localStorage', mineOf(slug), latest.current!.mine);
    });
  }

  return { counters, problem, toggle };
}
