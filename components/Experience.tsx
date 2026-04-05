'use client';
import { ReactNode, useState } from 'react';
import { TerminalChrome } from './TerminalChrome';
import { useLocale } from './LocaleProvider';
import { siteConfig, commentPrefix } from '@/config/content';
import { useCommandTyping } from '@/lib/useCommandTyping';

const VISIBLE = 4;

export function Experience() {
  const { t } = useLocale();
  const experience = siteConfig.experience;
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [offset, setOffset] = useState(0);
  const { ref, displayed, done } = useCommandTyping('$ cat experience.log');

  if (experience.length === 0) return null;

  const canPrev = offset > 0;
  const canNext = offset + VISIBLE < experience.length;
  const visible = experience.slice(offset, offset + VISIBLE);
  const selected = selectedIdx !== null ? experience[selectedIdx] : null;
  const showArrows = experience.length > VISIBLE;

  return (
    <section id="experience" className="px-4 py-20">
      <div className="max-w-3xl mx-auto" ref={ref as React.RefObject<HTMLDivElement>}>
        <p className="font-mono text-sm text-[var(--primary)] mb-8 min-h-[1.25rem]">
          {done ? (
            <><span className="text-[var(--muted)]">$</span> cat experience.log</>
          ) : (
            <>{displayed}<span className="cursor-blink">▌</span></>
          )}
        </p>

        <div className={`transition-opacity duration-500 ${done ? 'opacity-100' : 'opacity-0'}`}>
        {/* Carousel */}
        <div className="flex items-center gap-4 mb-8">
          {showArrows && (
            <button
              onClick={() => setOffset((o) => Math.max(0, o - 1))}
              disabled={!canPrev}
              className={`font-mono text-sm transition-colors flex-shrink-0 ${
                canPrev
                  ? 'text-[var(--muted)] hover:text-[var(--primary)]'
                  : 'text-[var(--muted)] opacity-30 pointer-events-none'
              }`}
              aria-label="Previous"
            >
              [←]
            </button>
          )}

          <div className="flex gap-6 flex-1 justify-center flex-wrap">
            {visible.map((entry, i) => {
              const realIdx = offset + i;
              const isSelected = selectedIdx === realIdx;
              return (
                <button
                  key={entry.name}
                  onClick={() => setSelectedIdx(isSelected ? null : realIdx)}
                  aria-pressed={isSelected}
                  title={entry.name}
                  className={`w-64 h-32 flex items-center justify-center p-3 border transition-all duration-200 ${
                    isSelected
                      ? 'border-transparent opacity-90'
                      : 'border-transparent opacity-50 hover:opacity-75'
                  }`}
                >
                  <div
                    role="img"
                    aria-label={entry.name}
                    style={{
                      maskImage: `url(${entry.logo})`,
                      WebkitMaskImage: `url(${entry.logo})`,
                      maskSize: 'contain',
                      WebkitMaskSize: 'contain',
                      maskRepeat: 'no-repeat',
                      WebkitMaskRepeat: 'no-repeat',
                      maskPosition: 'center',
                      WebkitMaskPosition: 'center',
                      backgroundColor: isSelected ? 'var(--primary)' : 'var(--muted)',
                      width: '100%',
                      height: '100%',
                    }}
                  />
                </button>
              );
            })}
          </div>

          {showArrows && (
            <button
              onClick={() =>
                setOffset((o) => Math.min(experience.length - VISIBLE, o + 1))
              }
              disabled={!canNext}
              className={`font-mono text-sm transition-colors flex-shrink-0 ${
                canNext
                  ? 'text-[var(--muted)] hover:text-[var(--primary)]'
                  : 'text-[var(--muted)] opacity-30 pointer-events-none'
              }`}
              aria-label="Next"
            >
              [→]
            </button>
          )}
        </div>

        {/* Detail panel */}
        {selected ? (
          <TerminalChrome title={`${selected.name}/`}>
            <div className="font-mono text-sm space-y-4">
              <div className="space-y-1.5">
                <InfoRow label={t.experience.labels.role}   value={selected.role} />
                { (selected.period != undefined) && <InfoRow label={t.experience.labels.period} value={selected.period} /> }
                <InfoRow label={t.experience.labels.stack}  value={selected.stack.join(', ')} />
                { (selected.url != undefined) && <InfoRow label={t.experience.labels.url} value={<a href={selected.url}>{selected.url}</a>} /> }
              </div>
              <div className="h-px bg-[var(--border)]" />
              <p className="text-[var(--text-body)] leading-relaxed text-xs">
                <span className="text-[var(--primary)] mr-2">{commentPrefix}</span>
                {selected.description}
              </p>
            </div>
          </TerminalChrome>
        ) : (
          <p className="font-mono text-xs text-[var(--muted)]">
            <span className="text-[var(--primary)]">{commentPrefix}</span>{' '}
            {t.experience.clickHint}
          </p>
        )}
        </div>
      </div>
    </section>
  );
}

function InfoRow({ label, value }: { label: string; value: string | ReactNode }) {
  return (
    <p className="text-[var(--secondary)]">
      <span className="text-[var(--primary)] mr-2">&gt;</span>
      <span className="text-[var(--muted)] inline-block w-16">{label}</span>
      <span className="text-[var(--muted)] mx-2">::</span>
      <span>{value}</span>
    </p>
  );
}
