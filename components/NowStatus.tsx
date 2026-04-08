'use client';
import { TerminalChrome } from './TerminalChrome';
import { useCommandTyping } from '@/lib/useCommandTyping';
import { siteConfig, commentPrefix } from '@/config/content';

export function NowStatus() {
  const { ref, displayed, done } = useCommandTyping('$ cat status.txt');

  if (!siteConfig.now.text) return null;

  return (
    <section className="px-4 py-20">
      <div className="max-w-3xl mx-auto">
        <div ref={ref} className="flex items-center gap-3 mb-4 font-mono text-sm">
          <p className="text-[var(--primary)] min-h-[1.25rem]">
            {displayed}
          </p>
        </div>
        <div className={`transition-opacity duration-500 ${done ? 'opacity-100' : 'opacity-0'}`}>
          <TerminalChrome title="status.txt">
            <div className="font-mono text-sm space-y-2">
              <p className="text-[var(--text-body)]">
                <span className="text-[var(--secondary)]">{commentPrefix}</span>{' '}
                status: {siteConfig.now.text}
              </p>
              <p className="text-[var(--muted)]">
                <span className="text-[var(--secondary)]">{commentPrefix}</span>{' '}
                updated: {siteConfig.now.updatedAt}
              </p>
            </div>
          </TerminalChrome>
        </div>
      </div>
    </section>
  );
}
