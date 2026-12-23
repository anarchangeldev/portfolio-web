'use client';
import { useEffect } from 'react';
import { ui } from '@/config/site';
import { siteConfig } from '@/config/content';
import { useText } from './useText';

const TERMINAL = '/terminal';

/** `~` opens the old terminal site. */
function useTerminalKey() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.repeat) return;
      if ((e.target as HTMLElement).closest('input, textarea, select, [contenteditable]')) return;
      // On layouts where ~ is a dead key (Czech, German…) the browser reports "Dead"
      const isTilde = e.key === '~' || e.key === '`' || (e.key === 'Dead' && e.code === 'Backquote');
      if (isTilde) window.location.assign(TERMINAL);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
}

export function SiteFoot() {
  const tx = useText();
  useTerminalKey();

  const swapPalette = () => {
    const root = document.documentElement;
    if (root.dataset.palette) delete root.dataset.palette;
    else root.dataset.palette = 'led';
  };

  return (
    <footer className="band foot dark">
      <div className="in">
        <a className="link" href={siteConfig.socials.github}>GitHub</a>
        <a className="link" href={siteConfig.socials.linkedin}>LinkedIn</a>
        <span className="end">{tx(ui.foot.key)}<kbd>~</kbd>{tx(ui.foot.keyFor)}</span>
        {/* Different root layout, so a plain full-page link */}
        <a className="quiet" href={TERMINAL}>{tx(ui.foot.terminal)}</a>
        <button className="quiet" type="button" onClick={swapPalette}>{tx(ui.foot.palette)}</button>
      </div>
    </footer>
  );
}
