'use client';
import Link from 'next/link';
import { ui } from '@/config/site';
import { SiteHead } from './SiteHead';
import { useText } from './useText';

export function Lost() {
  const tx = useText();
  return (
    <>
      <SiteHead tone="violet" />
      <main id="obsah" className="band t-violet">
        <div className="in">
          <h1>{tx(ui.lost.title)}</h1>
          <p className="lead">{tx(ui.lost.lead)}</p>
          <p className="gap"><Link className="btn" href="/">{tx(ui.home)}</Link></p>
        </div>
      </main>
    </>
  );
}
