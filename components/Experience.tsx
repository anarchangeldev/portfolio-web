'use client';
import { ReactNode, useState, useEffect } from 'react';
import { TerminalChrome } from './TerminalChrome';
import { useLocale } from './LocaleProvider';
import { siteConfig, commentPrefix } from '@/config/content';
import { useCommandTyping } from '@/lib/useCommandTyping';

export function Experience() {
  const { t } = useLocale();
  const experience = siteConfig.experience;

  const n = experience.length;
  const defaultIdx = (() => {
    const i = experience.findIndex(e => e.main);
    return i >= 0 ? i : n - 1;
  })();

  const [activeIdx, setActiveIdx]   = useState(defaultIdx);
  const [showDetail, setShowDetail] = useState(true);
  const [isMobile, setIsMobile]     = useState(false);
  const { ref, displayed, done }    = useCommandTyping('$ cat experience.log');

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  if (n === 0) return null;

  // ── Infinite navigation ─────────────────────────────────────────────────────
  const prev = () => { setActiveIdx((activeIdx - 1 + n) % n); setShowDetail(true); };
  const next = () => { setActiveIdx((activeIdx + 1) % n); setShowDetail(true); };

  // Desktop: 3-slot window — always derived from activeIdx via modulo
  const leftIdx  = (activeIdx - 1 + n) % n;
  const rightIdx = (activeIdx + 1) % n;

  const selected = showDetail ? experience[activeIdx] : null;

  // ── Logo button ─────────────────────────────────────────────────────────────
  function LogoButton({
    entryIdx,
    className,
    onClick,
  }: {
    entryIdx: number;
    className?: string;
    onClick: () => void;
  }) {
    const entry      = experience[entryIdx];
    const isSelected = entryIdx === activeIdx && showDetail;
    console.log(entry)
    console.log(entryIdx)
    return (
      <button
        onClick={onClick}
        aria-pressed={isSelected}
        title={entry.name}
        className={`flex items-center justify-center p-3 border border-transparent transition-all duration-200 ${
          isSelected ? 'opacity-90' : 'opacity-50 hover:opacity-75'
        } ${className ?? ''}`}
      >
        <div
          role="img"
          aria-label={entry.name}
          style={{
            maskImage:          `url(${entry.logo})`,
            WebkitMaskImage:    `url(${entry.logo})`,
            maskSize:           'contain',
            WebkitMaskSize:     'contain',
            maskRepeat:         'no-repeat',
            WebkitMaskRepeat:   'no-repeat',
            maskPosition:       'center',
            WebkitMaskPosition: 'center',
            backgroundColor:    isSelected ? 'var(--primary)' : 'var(--muted)',
            width:  '100%',
            height: '100%',
          }}
        />
      </button>
    );
  }

  // ── Arrow button shared style ───────────────────────────────────────────────
  const arrowClass = (visible: boolean) =>
    `font-mono text-sm flex-shrink-0 transition-colors text-[var(--muted)] hover:text-[var(--primary)] ${
      visible ? '' : 'invisible pointer-events-none'
    }`;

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

          {isMobile ? (
            /* ── Mobile: single-item infinite carousel ─────────────────────── */
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-3">
                <button onClick={prev} aria-label="Previous"
                  className="font-mono text-sm flex-shrink-0 transition-colors text-[var(--muted)] hover:text-[var(--primary)]">
                  [←]
                </button>

                <div className="flex-1 h-28">
                  <LogoButton
                    entryIdx={activeIdx}
                    className="w-full h-full"
                    onClick={() => setShowDetail(s => !s)}
                  />
                </div>

                <button onClick={next} aria-label="Next"
                  className="font-mono text-sm flex-shrink-0 transition-colors text-[var(--muted)] hover:text-[var(--primary)]">
                  [→]
                </button>
              </div>

              {/* Dot indicators */}
              {n > 1 && (
                <div className="flex justify-center gap-2 font-mono text-xs">
                  {experience.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => { setActiveIdx(i); setShowDetail(true); }}
                      aria-label={`Go to ${experience[i].name}`}
                      style={{
                        color: i === activeIdx ? 'var(--primary)' : 'var(--border)',
                        lineHeight: 1,
                      }}
                    >
                      {i === activeIdx ? '■' : '□'}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* ── Desktop: 3-slot infinite carousel, center = active ─────────── */
            <div className="flex items-center gap-3 mb-8 min-w-0">
              <button onClick={prev} aria-label="Previous"
                className={arrowClass(n > 1)}>
                [←]
              </button>

              {/* Logos container — overflow hidden, gradient fades on both edges */}
              <div className="relative flex-1 min-w-0 overflow-hidden">
                {/* Left fade — always shown for infinite feel when n > 1 */}
                {n > 1 && (
                  <div
                    className="absolute left-0 top-0 bottom-0 w-14 z-10 pointer-events-none"
                    style={{ background: 'linear-gradient(to right, var(--bg), transparent)' }}
                  />
                )}

                <div className="flex gap-3">
                  {/* Left slot */}
                  {n > 1 && (
                    <LogoButton
                      entryIdx={leftIdx}
                      className="flex-1 min-w-0 h-28"
                      onClick={() => { setActiveIdx(leftIdx); setShowDetail(true); }}
                    />
                  )}

                  {/* Center slot — clicking toggles detail panel */}
                  <LogoButton
                    entryIdx={activeIdx}
                    className="flex-1 min-w-0 h-28"
                    onClick={() => setShowDetail(s => !s)}
                  />

                  {/* Right slot */}
                  {n > 1 && (
                    <LogoButton
                      entryIdx={rightIdx}
                      className="flex-1 min-w-0 h-28"
                      onClick={() => { setActiveIdx(rightIdx); setShowDetail(true); }}
                    />
                  )}
                </div>

                {/* Right fade */}
                {n > 1 && (
                  <div
                    className="absolute right-0 top-0 bottom-0 w-14 z-10 pointer-events-none"
                    style={{ background: 'linear-gradient(to left, var(--bg), transparent)' }}
                  />
                )}
              </div>

              <button onClick={next} aria-label="Next"
                className={arrowClass(n > 1)}>
                [→]
              </button>
            </div>
          )}

          {/* Detail panel */}
          {selected ? (
            <TerminalChrome title={`${selected.name}/`}>
              <div className="font-mono text-sm space-y-4">
                <div className="space-y-1.5">
                  <InfoRow label={t.experience.labels.role}   value={selected.role} />
                  {selected.period !== undefined && (
                    <InfoRow label={t.experience.labels.period} value={selected.period} />
                  )}
                  <InfoRow label={t.experience.labels.stack}  value={selected.stack.join(', ')} />
                  {selected.url !== undefined && (
                    <InfoRow label={t.experience.labels.url}
                      value={<a href={selected.url}>{selected.url}</a>} />
                  )}
                </div>
                <div className="h-px bg-[var(--border)]" />
                <p className="text-[var(--text-body)] leading-relaxed text-xs">
                  <span className="text-[var(--primary)] mr-2">{commentPrefix}</span>
                  {selected.descriptionKey
                    ? (t.experience.descriptions[selected.descriptionKey] ?? selected.description)
                    : selected.description}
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
