'use client';
import { useMemo } from 'react';
import { useTypewriter } from '@/lib/useTypewriter';
import { useLocale } from './LocaleProvider';
import { BlinkingCursor } from './BlinkingCursor';
import { siteConfig } from '@/config/content';

export function Hero() {
  const { locale, t } = useLocale();

  const lines = useMemo(
    () => [
      `> ${t.site.jobTitle}`,
      `> Java · TypeScript · ${siteConfig.location}`,
    ],
    // locale drives the rebuild; t.site.jobTitle changes with it
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [locale]
  );

  const { completedLines, currentTyping, isDone } = useTypewriter(lines, 45, 350, locale);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-4 py-24"
    >
      <div className="w-full max-w-3xl">
        {/* Terminal chrome */}
        <div className="border border-[var(--border)] bg-[var(--surface)]">
          {/* Title bar */}
          <div className="flex items-center gap-3 px-4 py-2.5 border-b border-[var(--border)]">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/70 block" />
              <span className="w-3 h-3 rounded-full bg-yellow-400/70 block" />
              <span className="w-3 h-3 rounded-full bg-green-500/70 block" />
            </div>
            <span className="text-xs font-mono text-[var(--muted)] flex-1 text-center select-none">
              {siteConfig.nickname}@portfolio:~$
            </span>
          </div>

          {/* Body */}
          <div className="p-8 sm:p-12">
            <div className="mb-8">
              <p className="text-xs font-mono text-[var(--muted)] mb-3">
                $ whoami --verbose
              </p>
              <h1 className="text-5xl sm:text-7xl font-mono font-bold tracking-tight text-[var(--primary)] hero-glow">
                {siteConfig.name}
              </h1>
              <p className="mt-2 font-mono text-lg text-[var(--secondary)]">
                <span className="text-[var(--muted)]">~/</span>{siteConfig.nickname}
              </p>
            </div>

            <div className="font-mono text-sm space-y-1 min-h-[5rem]">
              {completedLines.map((line, i) => (
                <p key={i} className="text-[var(--secondary)]">{line}</p>
              ))}
              {!isDone && (
                <p className="text-[var(--secondary)]">
                  {currentTyping}
                  <BlinkingCursor />
                </p>
              )}
              {isDone && (
                <p className="text-[var(--secondary)]">
                  <BlinkingCursor />
                </p>
              )}
            </div>

            <div className="mt-8 flex flex-wrap gap-3 font-mono text-xs">
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 border border-[var(--border)] text-[var(--muted)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors"
              >
                [ github↗ ]
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 border border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                [ linkedin↗ ]
              </a>
              {siteConfig.cvUrl && (
                <a
                  href={siteConfig.cvUrl}
                  download
                  className="px-4 py-2 border border-[var(--border)] text-[var(--muted)] hover:border-[var(--secondary)] hover:text-[var(--secondary)] transition-colors"
                >
                  [ download resume.pdf ]
                </a>
              )}
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs font-mono text-[var(--muted)] animate-pulse">
          {t.hero.scrollHint}
        </p>
      </div>
    </section>
  );
}
