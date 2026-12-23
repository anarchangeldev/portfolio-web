'use client';
import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeSwitcher } from './ThemeSwitcher';
import { FontSwitcher } from './FontSwitcher';
import { LocaleSwitcher } from './LocaleSwitcher';
import { AnimatedLogo } from './AnimatedLogo';
import { useLocale } from './LocaleProvider';
import { siteConfig } from '@/config/content';

type NavItem = {
  href: string;
  labelKey: keyof typeof import('@/lib/translations').translations.en.nav;
};

/** Top-level page links only — sections live within their pages */
const NAV_ITEMS: NavItem[] = [
  { href: '/terminal/about',    labelKey: 'about' },
  { href: '/terminal/projects', labelKey: 'projects' },
  { href: '#contact',  labelKey: 'contact' },
];

export function Navbar() {
  const { t } = useLocale();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === '/terminal';

  const navLinks = useMemo(
    () =>
      NAV_ITEMS.map((item) => ({
        ...item,
        label: t.nav[item.labelKey],
        isActive: !item.href.startsWith('#') && item.href === pathname,
      })),
    [t, pathname]
  );

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Close mobile menu after scrolling 100px
  useEffect(() => {
    if (!menuOpen) return;
    const startY = window.scrollY;
    const handler = () => {
      if (Math.abs(window.scrollY - startY) > 100) setMenuOpen(false);
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, [menuOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false); // eslint-disable-line react-hooks/set-state-in-effect
  }, [pathname]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      // Hash links: on home page scroll to section, elsewhere go home + hash
      if (isHome) {
        e.preventDefault();
        setMenuOpen(false);
        const el = document.querySelector(href);
        el?.scrollIntoView({ behavior: 'smooth' });
      } else {
        // Let the Link navigate to /{hash} which will land on home page + scroll
        setMenuOpen(false);
      }
    } else {
      setMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 border-b border-[var(--border)] font-mono transition-all ${
        scrolled ? 'bg-[var(--bg)]/95 backdrop-blur-sm' : 'bg-[var(--bg)]'
      }`}
    >
      <nav className="max-w-5xl mx-auto px-4 h-12 flex items-center justify-between gap-4">
        {/* Logo — shows path suffix when on subpages */}
        <Link
          href="/terminal"
          className="text-[var(--primary)] text-sm font-bold hover:opacity-80 transition-opacity flex-shrink-0"
        >
          <AnimatedLogo
            text={siteConfig.nickname}
            prefix="~/"
            prefixClassName="text-[var(--muted)]"
          />
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.labelKey}
              href={link.href.startsWith('#') && isHome ? link.href : (link.href.startsWith('#') ? `/terminal${link.href}` : link.href)}
              onClick={(e) => handleClick(e, link.href)}
              className={`px-3 py-1 text-xs transition-colors ${
                link.isActive
                  ? 'text-[var(--primary)]'
                  : 'text-[var(--muted)] hover:text-[var(--primary)] hover:bg-[var(--surface)]'
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div className="w-px h-4 bg-[var(--border)] mx-2" />

          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
          >
            github↗
          </a>
          <a
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
          >
            linkedin↗
          </a>

          <div className="w-px h-4 bg-[var(--border)] mx-2" />

          <ThemeSwitcher />

          <div className="w-px h-4 bg-[var(--border)] mx-1" />

          <FontSwitcher />

          <div className="w-px h-4 bg-[var(--border)] mx-1" />

          <LocaleSwitcher />
        </div>

        {/* Mobile: locale + theme + hamburger */}
        <div className="flex lg:hidden items-center gap-2">
          <LocaleSwitcher />
          <FontSwitcher />
          <ThemeSwitcher />
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="text-[var(--muted)] hover:text-[var(--primary)] transition-colors text-lg leading-none"
            aria-label="Toggle menu"
          >
            {menuOpen ? '✕' : '≡'}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[var(--border)] bg-[var(--surface)]">
          {navLinks.map((link) => (
            <Link
              key={link.labelKey}
              href={link.href.startsWith('#') && isHome ? link.href : (link.href.startsWith('#') ? `/terminal${link.href}` : link.href)}
              onClick={(e) => handleClick(e, link.href)}
              className={`block px-6 py-3 text-sm transition-colors font-mono border-b border-[var(--border)] last:border-0 ${
                link.isActive
                  ? 'text-[var(--primary)] bg-[var(--bg)]'
                  : 'text-[var(--muted)] hover:text-[var(--primary)] hover:bg-[var(--border)]'
              }`}
            >
              <span className="text-[var(--primary)]">$</span> cd ~/{link.label}
            </Link>
          ))}
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="block px-6 py-3 text-sm text-[var(--muted)] hover:text-[var(--accent)] transition-colors font-mono border-b border-[var(--border)]"
          >
            <span className="text-[var(--primary)]">$</span> open github↗
          </a>
          <a
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="block px-6 py-3 text-sm text-[var(--muted)] hover:text-[var(--accent)] transition-colors font-mono"
          >
            <span className="text-[var(--primary)]">$</span> open linkedin↗
          </a>
        </div>
      )}
    </header>
  );
}
