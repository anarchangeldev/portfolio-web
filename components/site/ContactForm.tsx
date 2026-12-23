'use client';
import { useState, type FormEvent } from 'react';
import { ui } from '@/config/site';
import { useText } from './useText';

type Status = 'idle' | 'sending' | 'sent' | 'failed' | 'noId';

export function ContactForm() {
  const tx = useText();
  const [status, setStatus] = useState<Status>('idle');

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const id = process.env.NEXT_PUBLIC_FORMSPREE_ID;
    if (!id) return setStatus('noId');

    setStatus('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (res.ok) form.reset();
      setStatus(res.ok ? 'sent' : 'failed');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <form className="form body" onSubmit={submit}>
      <label>{tx(ui.contact.name)}<input name="name" autoComplete="name" required /></label>
      <label>{tx(ui.contact.email)}<input name="email" type="email" autoComplete="email" required /></label>
      <label>{tx(ui.contact.message)}<textarea name="message" rows={5} required /></label>
      <button className="btn" type="submit" disabled={status === 'sending'}>
        {tx(status === 'sending' ? ui.contact.sending : ui.contact.submit)}
      </button>
      {status === 'sent' && <p role="status">{tx(ui.contact.sent)}</p>}
      {(status === 'failed' || status === 'noId') && <p role="alert">{tx(ui.contact[status])}</p>}
    </form>
  );
}
