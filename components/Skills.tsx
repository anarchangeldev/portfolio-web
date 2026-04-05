'use client';
import { useState, useEffect } from 'react';
import { TerminalChrome } from './TerminalChrome';
import { siteConfig } from '@/config/content';
import { useCommandTyping } from '@/lib/useCommandTyping';

export function Skills() {
  const [animated, setAnimated] = useState(false);
  const { ref, displayed, done } = useCommandTyping('$ ls -la skills/');

  useEffect(() => {
    if (done) {
      const t = setTimeout(() => setAnimated(true), 200);
      return () => clearTimeout(t);
    }
  }, [done]);

  const skills = siteConfig.skills;

  return (
    <section id="skills" className="px-4 py-20">
      <div className="max-w-3xl mx-auto" ref={ref as React.RefObject<HTMLDivElement>}>
        <p className="font-mono text-sm text-[var(--primary)] mb-4 min-h-[1.25rem]">
          {done ? (
            <><span className="text-[var(--muted)]">$</span> ls -la skills/</>
          ) : (
            <>{displayed}<span className="cursor-blink">▌</span></>
          )}
        </p>

        <div className={`transition-opacity duration-500 ${done ? 'opacity-100' : 'opacity-0'}`}>
        <TerminalChrome title="skills/">
          <div className="font-mono text-sm">
            <p className="text-[var(--secondary)] mb-3">skills/</p>

            {skills.map((cat, catIdx) => {
              const isLastCat = catIdx === skills.length - 1;
              const catConnector = isLastCat ? '└── ' : '├── ';
              const childPrefix = isLastCat ? '    ' : '│   ';

              return (
                <div key={cat.category}>
                  <p className="text-[var(--secondary)]">
                    <span className="text-[var(--muted)]">{catConnector}</span>
                    <span className="text-[var(--primary)]">{cat.category}/</span>
                  </p>

                  {cat.items.map((item, itemIdx) => {
                    const isLastItem = itemIdx === cat.items.length - 1;
                    const connector = isLastItem ? '└── ' : '├── ';

                    return (
                      <div
                        key={item.name}
                        className="flex items-center gap-3 py-0.5"
                      >
                        <span className="text-[var(--muted)] flex-shrink-0 select-none">
                          {childPrefix}{connector}
                        </span>
                        <span className="text-[var(--text-body)] w-28 flex-shrink-0">
                          {item.name}
                        </span>
                        {item.percent !== undefined && (
                          <>
                            <div className="flex-1 max-w-[140px] h-1.5 bg-[var(--border)] overflow-hidden">
                              <div
                                className="h-full bg-[var(--primary)] transition-all duration-1000 ease-out"
                                style={{ width: animated ? `${item.percent}%` : '0%' }}
                              />
                            </div>
                            <span className="text-[var(--muted)] text-xs w-8 text-right flex-shrink-0">
                              {item.percent}%
                            </span>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </TerminalChrome>
        </div>
      </div>
    </section>
  );
}
