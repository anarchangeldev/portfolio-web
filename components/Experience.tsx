'use client';
import { ReactNode, useState, useEffect, useRef } from 'react';
import { TerminalChrome } from './TerminalChrome';
import { useLocale } from './LocaleProvider';
import { siteConfig, commentPrefix } from '@/config/content';
import { useCommandTyping } from '@/lib/useCommandTyping';

const ANIM_MS = 300;

export function Experience() {
  const { t } = useLocale();
  const experience = siteConfig.experience;

  const n = experience.length;
  const defaultIdx = (() => {
    const i = experience.findIndex(e => e.main);
    return i >= 0 ? i : n - 1;
  })();

  const [activeIdx, setActiveIdx]   = useState(defaultIdx);
  const [prevIdx,   setPrevIdx]     = useState<number | null>(null);
  const [lastDir,   setLastDir]     = useState<'left' | 'right'>('right');
  const [showDetail, setShowDetail] = useState(true);
  const [isMobile,   setIsMobile]   = useState(false);
  const busyRef = useRef(false);

  const { ref, displayed, done } = useCommandTyping('$ cat experience.log');

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  if (n === 0) return null;

  const goTo = (targetIdx: number, dir: 'left' | 'right') => {
    if (busyRef.current || targetIdx === activeIdx) return;
    busyRef.current = true;
    setPrevIdx(activeIdx);
    setActiveIdx(targetIdx);
    setLastDir(dir);
    setShowDetail(true);
    setTimeout(() => {
      setPrevIdx(null);
      busyRef.current = false;
    }, ANIM_MS);
  };

  const leftIdx  = (activeIdx - 1 + n) % n;
  const rightIdx = (activeIdx + 1) % n;
  const prev = () => goTo(leftIdx,  'left');
  const next = () => goTo(rightIdx, 'right');

  const selected = showDetail ? experience[activeIdx] : null;

  // Mobile: slide full width. Desktop: shift 1 slot (33.333% of 3-slot row).
  const exitAnim  = (dir: 'left' | 'right', desktop: boolean) => {
    const name = desktop ? 'carousel-shift' : 'carousel-slide';
    const side = dir === 'right' ? 'left' : 'right';
    return `${name}-out-${side} ${ANIM_MS}ms ease-in-out forwards`;
  };
  const enterAnim = (dir: 'left' | 'right', desktop: boolean) => {
    const name = desktop ? 'carousel-shift' : 'carousel-slide';
    return `${name}-in-${dir} ${ANIM_MS}ms ease-in-out`;
  };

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
            /* ── Mobile: single-item carousel ──────────────────────────────── */
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-3">
                <button onClick={prev} aria-label="Previous"
                  className="font-mono text-sm flex-shrink-0 transition-colors text-[var(--muted)] hover:text-[var(--primary)]">
                  [←]
                </button>

                <div className="relative flex-1 h-28 overflow-hidden">
                  {prevIdx !== null && (
                    <div key={`out-${prevIdx}`} className="absolute inset-0"
                      style={{ animation: exitAnim(lastDir, false) }}>
                      <LogoButton entry={experience[prevIdx]} isActive={false}
                        className="w-full h-full" onClick={() => {}} />
                    </div>
                  )}
                  <div key={`in-${activeIdx}`} className="absolute inset-0"
                    style={{ animation: prevIdx !== null ? enterAnim(lastDir, false) : undefined }}>
                    <LogoButton entry={experience[activeIdx]} isActive={showDetail}
                      className="w-full h-full"
                      onClick={() => { if (!busyRef.current) setShowDetail(s => !s); }} />
                  </div>
                </div>

                <button onClick={next} aria-label="Next"
                  className="font-mono text-sm flex-shrink-0 transition-colors text-[var(--muted)] hover:text-[var(--primary)]">
                  [→]
                </button>
              </div>

              {n > 1 && (
                <div className="flex justify-center gap-2 font-mono text-xs">
                  {experience.map((_, i) => (
                    <button key={i}
                      onClick={() => goTo(i, i > activeIdx ? 'right' : 'left')}
                      aria-label={`Go to ${experience[i].name}`}
                      style={{ color: i === activeIdx ? 'var(--primary)' : 'var(--border)', lineHeight: 1 }}>
                      {i === activeIdx ? '■' : '□'}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* ── Desktop: 3-slot row, whole row shifts 1 slot ───────────────── */
            <div className="flex items-center gap-3 mb-8 min-w-0">
              <button onClick={prev} aria-label="Previous" className={arrowClass(n > 1)}>
                [←]
              </button>

              <div className="relative flex-1 min-w-0 overflow-hidden h-28">
                {n > 1 && (
                  <div className="absolute left-0 top-0 bottom-0 w-14 z-10 pointer-events-none"
                    style={{ background: 'linear-gradient(to right, var(--bg), transparent)' }} />
                )}

                {/* Outgoing row — 1-slot exit */}
                {prevIdx !== null && (() => {
                  const pL = (prevIdx - 1 + n) % n;
                  const pR = (prevIdx + 1) % n;
                  return (
                    <div key={`out-${prevIdx}`} className="absolute inset-0 flex gap-3"
                      style={{ animation: exitAnim(lastDir, true) }}>
                      {n > 1 && <LogoButton entry={experience[pL]} isActive={false} className="flex-1 min-w-0 h-full" onClick={() => {}} />}
                      <LogoButton entry={experience[prevIdx]} isActive={false} className="flex-1 min-w-0 h-full" onClick={() => {}} />
                      {n > 1 && <LogoButton entry={experience[pR]} isActive={false} className="flex-1 min-w-0 h-full" onClick={() => {}} />}
                    </div>
                  );
                })()}

                {/* Incoming row — 1-slot enter */}
                {(() => {
                  const aL = (activeIdx - 1 + n) % n;
                  const aR = (activeIdx + 1) % n;
                  return (
                    <div key={`in-${activeIdx}`} className="absolute inset-0 flex gap-3"
                      style={{ animation: prevIdx !== null ? enterAnim(lastDir, true) : undefined }}>
                      {n > 1 && (
                        <LogoButton entry={experience[aL]} isActive={false} className="flex-1 min-w-0 h-full"
                          onClick={() => goTo(aL, 'left')} />
                      )}
                      <LogoButton entry={experience[activeIdx]} isActive={showDetail} className="flex-1 min-w-0 h-full"
                        onClick={() => { if (!busyRef.current) setShowDetail(s => !s); }} />
                      {n > 1 && (
                        <LogoButton entry={experience[aR]} isActive={false} className="flex-1 min-w-0 h-full"
                          onClick={() => goTo(aR, 'right')} />
                      )}
                    </div>
                  );
                })()}

                {n > 1 && (
                  <div className="absolute right-0 top-0 bottom-0 w-14 z-10 pointer-events-none"
                    style={{ background: 'linear-gradient(to left, var(--bg), transparent)' }} />
                )}
              </div>

              <button onClick={next} aria-label="Next" className={arrowClass(n > 1)}>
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

function LogoButton({
  entry,
  isActive,
  className,
  onClick,
}: {
  entry: (typeof siteConfig.experience)[number];
  isActive: boolean;
  className?: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={isActive}
      title={entry.name}
      className={`flex items-center justify-center p-3 border border-transparent transition-all duration-200 ${
        isActive ? 'opacity-90' : 'opacity-50 hover:opacity-75'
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
          backgroundColor:    isActive ? 'var(--primary)' : 'var(--muted)',
          width:  '100%',
          height: '100%',
        }}
      />
    </button>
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
