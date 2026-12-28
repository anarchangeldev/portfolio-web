'use client';
import { useSyncExternalStore } from 'react';
import { projectViews, VIEW_KEY, type ProjectView } from '@/lib/projectViews';

const listeners = new Set<() => void>();

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => { listeners.delete(notify); };
};
/** The attribute is the truth, the CSS reads it too. */
const read = () => (document.documentElement.dataset.projects as ProjectView | undefined) ?? projectViews[0];

function choose(view: ProjectView) {
  document.documentElement.dataset.projects = view;
  try {
    localStorage.setItem(VIEW_KEY, view);
  } catch {
    // without storage the choice lasts until the page is reloaded
  }
  listeners.forEach((notify) => notify());
}

export function useProjectView() {
  return [useSyncExternalStore(subscribe, read, () => projectViews[0]), choose] as const;
}
