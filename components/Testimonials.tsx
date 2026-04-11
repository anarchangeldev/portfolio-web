'use client';
import { TerminalChrome } from './TerminalChrome';
import { useCommandTyping } from '@/lib/useCommandTyping';
import { useLocale } from './LocaleProvider';
import { siteConfig } from '@/config/content';

export function Testimonials() {
  const { t } = useLocale();
  const count = siteConfig.testimonials.length;
  const { ref, displayed, done } = useCommandTyping(`$ tail -n ${count} references.log`);

  if (count === 0) return null;

  return (
    <section className="px-4 py-20">
      <div className="max-w-3xl mx-auto">
        <div ref={ref} className="flex items-center gap-3 mb-4 font-mono text-sm">
          <p className="text-[var(--primary)] min-h-[1.25rem]">
            {displayed}
          </p>
        </div>
        <div className={`transition-opacity duration-500 ${done ? 'opacity-100' : 'opacity-0'}`}>
          <TerminalChrome title="references.log">
            <div className="font-mono text-sm space-y-4">
              {siteConfig.testimonials.map((testimonial, i) => {
                // Use translated quote if available
                const quote =
                  testimonial.quoteKey && t.testimonials?.quotes?.[testimonial.quoteKey]
                    ? t.testimonials.quotes[testimonial.quoteKey]
                    : testimonial.quote;

                return (
                  <div key={i} className="space-y-1">
                    <p className="text-[var(--text-body)]">
                      <span className="text-[var(--accent)]">[INFO]</span>{' '}
                      {'"'}{quote}{'"'}
                    </p>
                    <p className="text-[var(--muted)] pl-6">
                      {'— '}{testimonial.name} @ {testimonial.company}
                    </p>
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
