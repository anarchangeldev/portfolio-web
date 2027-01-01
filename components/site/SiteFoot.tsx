'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { ui } from '@/config/site';
import { siteConfig } from '@/config/content';
import { useText } from './useText';

const TERMINAL = '/terminal';
const YEAR = 2027;

/** `~` opens the terminal. */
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
      <div className="in foot-top">
        <div>
          <p className="brand">{siteConfig.name}</p>
          <p>{tx(ui.foot.lead)}</p>
          <p className="foot-dim">{tx(ui.foot.place)}</p>
        </div>
        <nav aria-label={tx(ui.foot.links)}>
          <a className="link" href={siteConfig.socials.github}>GitHub</a>
          <a className="link" href={siteConfig.socials.linkedin}>LinkedIn</a>
          <Link className="link" href="/articles">{tx(ui.nav.articles)}</Link>
          <Link className="link" href="/services">{tx(ui.services.name)}</Link>
          <Link className="link" href="/cv">{tx(ui.cv.title)}</Link>
        </nav>
      </div>
      <div className="in foot-end">
        <p className="foot-dim">© {YEAR} {siteConfig.name}. {tx(ui.foot.rights)}</p>
        <span className="end">{tx(ui.foot.key)}<kbd>~</kbd>{tx(ui.foot.keyFor)}</span>
        {/* Different root layout, so a plain full-page link */}
        <a className="quiet" href={TERMINAL}>{tx(ui.foot.terminal)}</a>
        <button className="quiet" type="button" onClick={swapPalette}>{tx(ui.foot.palette)}</button>
      </div>
    </footer>
  );
}
