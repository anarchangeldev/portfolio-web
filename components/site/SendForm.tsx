'use client';
import { useState, type FormEvent, type ReactNode } from 'react';
import { ui } from '@/config/site';
import { sendMessage, type SendResult } from '@/lib/contact';
import { useText } from './useText';

type Status = 'idle' | 'sending' | SendResult;

/** Name, e-mail, the given fields and the button. Formspree uses `_subject` as the subject of the e-mail. */
export function SendForm({ subject, children }: { subject: (data: FormData) => string | undefined; children: ReactNode }) {
  const tx = useText();
  const [status, setStatus] = useState<Status>('idle');

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const _subject = subject(data);
    setStatus('sending');
    const result = await sendMessage({ ...Object.fromEntries(data), ...(_subject && { _subject }) });
    if (result === 'sent') form.reset();
    setStatus(result);
  };

  return (
    <form className="form body" onSubmit={submit}>
      <label>{tx(ui.contact.name)}<input name="name" autoComplete="name" required /></label>
      <label>{tx(ui.contact.email)}<input name="email" type="email" autoComplete="email" required /></label>
      {children}
      <button className="btn" type="submit" disabled={status === 'sending'}>
        {tx(status === 'sending' ? ui.contact.sending : ui.contact.submit)}
      </button>
      {status === 'sent' && <p role="status">{tx(ui.contact.sent)}</p>}
      {(status === 'failed' || status === 'noId') && <p role="alert">{tx(ui.contact[status])}</p>}
    </form>
  );
}
