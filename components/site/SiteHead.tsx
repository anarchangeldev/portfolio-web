'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale } from '@/components/LocaleProvider';
import { ui, type Tone } from '@/config/site';
import { siteConfig } from '@/config/content';
import { locales } from '@/lib/locales';
import { useText } from './useText';

export function SiteHead({ tone }: { tone: Tone | 'paper' }) {
  const tx = useText();
  const { locale, setLocale } = useLocale();
  const path = usePathname();
  /** `page` for the page itself, `true` for the pages below it */
  const current = (href: string) => (path === href ? 'page' : path.startsWith(`${href}/`) ? 'true' : undefined);

  return (
    <header className={`head t-${tone}`}>
      <a className="skip" href="#obsah">{tx(ui.skip)}</a>
      <div className="in">
        <Link className="brand" href="/">{siteConfig.nickname}</Link>
        <nav aria-label="Menu">
          <Link href="/projects" aria-current={current('/projects')}>{tx(ui.nav.projects)}</Link>
          <Link href="/#about">{tx(ui.nav.about)}</Link>
          <Link href="/#experience">{tx(ui.nav.experience)}</Link>
          <Link href="/articles" aria-current={current('/articles')}>{tx(ui.nav.articles)}</Link>
          <Link className="btn" href="/#contact">{tx(ui.nav.contact)}</Link>
        </nav>
        <div className="lang" role="group" aria-label={tx(ui.nav.language)}>
          {locales.map((l) => (
            <button key={l.id} type="button" lang={l.id} aria-pressed={locale === l.id} onClick={() => setLocale(l.id)}>
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
