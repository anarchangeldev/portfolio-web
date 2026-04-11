'use client';
import { useState, FormEvent } from 'react';
import { TerminalChrome } from './TerminalChrome';
import { useLocale } from './LocaleProvider';
import { siteConfig } from '@/config/content';
import { commentPrefix } from '@/config/content';
import { useCommandTyping } from '@/lib/useCommandTyping';

type FormStatus = 'idle' | 'sending' | 'sent' | 'error';

export function Contact() {
  const { t } = useLocale();
  const [status, setStatus] = useState<FormStatus>('idle');
  const { ref, displayed, done } = useCommandTyping('$ ./send_message.sh');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');

    const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;
    if (!formspreeId) {
      setStatus('error');
      return;
    }

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="px-4 py-20 pb-32">
      <div className="max-w-3xl mx-auto" ref={ref as React.RefObject<HTMLDivElement>}>
        <p className="font-mono text-sm text-[var(--primary)] mb-4 min-h-[1.25rem]">
          {done ? (
            <><span className="text-[var(--muted)]">$</span> ./send_message.sh</>
          ) : (
            <>{displayed}<span className="cursor-blink">▌</span></>
          )}
        </p>

        <div className={`transition-opacity duration-500 ${done ? 'opacity-100' : 'opacity-0'}`}>
        <TerminalChrome title="contact.sh">
          <div className="font-mono text-sm space-y-6">
            {status === 'sent' ? (
              <div className="space-y-2">
                <p className="text-[var(--primary)]">{t.contact.success.message}</p>
                <p className="text-[var(--muted)]">&gt; Exit code: 0</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-4 text-[var(--accent)] hover:underline text-xs"
                >
                  {t.contact.success.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <FormField
                  id="name"
                  label={t.contact.fields.name}
                  placeholder={commentPrefix}
                  type="text"
                  required
                />
                <FormField
                  id="email"
                  label={t.contact.fields.email}
                  placeholder={commentPrefix}
                  type="email"
                  required
                />
                <FormField
                  id="message"
                  label={t.contact.fields.message}
                  placeholder={commentPrefix}
                  type="textarea"
                  required
                />

                {status === 'error' && (
                  <p className="text-[var(--accent)] text-xs">
                    &gt; Error: {process.env.NEXT_PUBLIC_FORMSPREE_ID
                      ? t.contact.error.failed
                      : t.contact.error.noId}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="px-6 py-2 border border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-[var(--bg)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-xs"
                >
                  {status === 'sending' ? t.contact.sending : t.contact.submit}
                </button>
              </form>
            )}

            <div className="h-px bg-[var(--border)]" />

            <div className="text-[var(--muted)] space-y-1 text-xs">
              <p>{commentPrefix} {t.contact.altContact}</p>
              <p>
                &gt;{' '}
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent)] hover:underline"
                >
                  github↗
                </a>
                {'  '}
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent)] hover:underline"
                >
                  linkedin↗
                </a>
              </p>
            </div>
          </div>
        </TerminalChrome>
        </div>
      </div>
    </section>
  );
}

function FormField({
  id,
  label,
  placeholder,
  type,
  required,
}: {
  id: string;
  label: string;
  placeholder: string;
  type: 'text' | 'email' | 'textarea';
  required?: boolean;
}) {
  const baseClass =
    'w-full bg-transparent border border-[var(--border)] px-3 py-2 text-[var(--secondary)] placeholder-[var(--muted)] focus:outline-none focus:border-[var(--primary)] font-mono text-sm transition-colors';

  return (
    <div className="flex items-start gap-2">
      <label htmlFor={id} className="text-[var(--primary)] flex-shrink-0 pt-2.5">
        &gt;
      </label>
      <div className="flex-1">
        <label htmlFor={id} className="text-[var(--muted)] text-xs block mb-1">
          {label}:
        </label>
        {type === 'textarea' ? (
          <textarea
            id={id}
            name={id}
            required={required}
            rows={4}
            className={baseClass + ' resize-none'}
            placeholder={placeholder}
          />
        ) : (
          <input
            id={id}
            name={id}
            type={type}
            required={required}
            className={baseClass}
            placeholder={placeholder}
          />
        )}
      </div>
    </div>
  );
}
