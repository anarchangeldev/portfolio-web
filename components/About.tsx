'use client';
import { TerminalChrome } from './TerminalChrome';
import { useLocale } from './LocaleProvider';
import { siteConfig, commentPrefix } from '@/config/content';
import { ui } from '@/config/site';
import { useCommandTyping } from '@/lib/useCommandTyping';

export function About() {
  const { t, locale } = useLocale();
  const { ref, displayed, done } = useCommandTyping('$ whoami');

  return (
    <section id="about" className="px-4 py-20">
      <div className="max-w-3xl mx-auto" ref={ref as React.RefObject<HTMLDivElement>}>
        <p className="font-mono text-sm text-[var(--primary)] mb-4 min-h-[1.25rem]">
          {done ? (
            <><span className="text-[var(--muted)]">$</span> whoami</>
          ) : (
            <>{displayed}<span className="cursor-blink">▌</span></>
          )}
        </p>

        <div className={`transition-opacity duration-500 ${done ? 'opacity-100' : 'opacity-0'}`}>
        <TerminalChrome title="about.txt">
          <div className="font-mono text-sm space-y-6">
            {/* Identity block */}
            <div className="space-y-1.5">
              <InfoRow label={t.about.labels.name}     value={siteConfig.name} />
              <InfoRow label={t.about.labels.alias}    value={siteConfig.nickname} />
              <InfoRow label={t.about.labels.role}     value={t.site.jobTitle} />
              <InfoRow label={t.about.labels.location} value={siteConfig.location} />
            </div>

            <div className="h-px bg-[var(--border)]" />

            <p className="text-[var(--text-body)] leading-relaxed">
              {ui.about.lead[locale]} {ui.about.more[locale]}
            </p>

            <div className="h-px bg-[var(--border)]" />

            {/* Languages */}
            <div>
              <p className="text-[var(--muted)] text-xs mb-2">{commentPrefix} {t.about.spokenLanguages}</p>
              {siteConfig.languages.map((lang) => (
                <p key={lang.name} className="text-[var(--secondary)]">
                  <span className="text-[var(--primary)] mr-2">&gt;</span>
                  <span className="text-[var(--muted)] inline-block w-16">{lang.name.toLowerCase()}</span>
                  <span className="text-[var(--muted)] mx-2">::</span>
                  <span className="text-[var(--accent)]">{lang.level.toLowerCase()}</span>
                </p>
              ))}
            </div>
          </div>
        </TerminalChrome>
        </div>
      </div>
    </section>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <p className="text-[var(--secondary)]">
      <span className="text-[var(--primary)] mr-2">&gt;</span>
      <span className="text-[var(--muted)] inline-block w-16">{label}</span>
      <span className="text-[var(--muted)] mx-2">::</span>
      <span>{value}</span>
    </p>
  );
}
