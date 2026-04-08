'use client';
import { useState, useEffect } from 'react';
import { ThemeSwitcher } from './ThemeSwitcher';
import { FontSwitcher } from './FontSwitcher';
import { LocaleSwitcher } from './LocaleSwitcher';
import { useLocale } from './LocaleProvider';
import { siteConfig } from '@/config/content';

export function Navbar() {
  const { t } = useLocale();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Computed inside component — depends on translated t.nav.*
  const navLinks = [
    { href: '#about',      label: t.nav.about      },
    { href: '#skills',     label: t.nav.skills     },
    { href: '#experience', label: t.nav.experience },
    { href: '#contact',    label: t.nav.contact    },
  ];

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Close mobile menu after scrolling 100px from where it was opened
  useEffect(() => {
    if (!menuOpen) return;
    const startY = window.scrollY;
    const handler = () => {
      if (Math.abs(window.scrollY - startY) > 100) setMenuOpen(false);
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 border-b border-[var(--border)] font-mono transition-all ${
        scrolled ? 'bg-[var(--bg)]/95 backdrop-blur-sm' : 'bg-[var(--bg)]'
      }`}
    >
      <nav className="max-w-5xl mx-auto px-4 h-12 flex items-center justify-between gap-4">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
          className="text-[var(--primary)] text-sm font-bold hover:opacity-80 transition-opacity flex-shrink-0"
        >
          <span className="text-[var(--muted)]">~/</span>
          {siteConfig.nickname}
        </a>

        {/* Desktop nav */}
        <div className="hidden sm:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              className="px-3 py-1 text-xs text-[var(--muted)] hover:text-[var(--primary)] hover:bg-[var(--surface)] transition-colors"
            >
              {link.label}
            </a>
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
        <div className="flex sm:hidden items-center gap-2">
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
        <div className="sm:hidden border-t border-[var(--border)] bg-[var(--surface)]">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              className="block px-6 py-3 text-sm text-[var(--muted)] hover:text-[var(--primary)] hover:bg-[var(--border)] transition-colors font-mono border-b border-[var(--border)] last:border-0"
            >
              <span className="text-[var(--primary)]">$</span> {link.label}
            </a>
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
