'use client';
import { useState, type FormEvent } from 'react';
import { ui } from '@/config/site';
import { sendMessage, type SendResult } from '@/lib/contact';
import { useText } from './useText';

type Status = 'idle' | 'sending' | SendResult;

/** Formspree uses `_subject` as the subject of the e-mail. */
function withSubject(data: FormData) {
  const topic = data.get('topic');
  return { ...Object.fromEntries(data), ...(topic && { _subject: `Web: ${topic}` }) };
}

export function ContactForm() {
  const tx = useText();
  const [status, setStatus] = useState<Status>('idle');

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    const result = await sendMessage(withSubject(new FormData(form)));
    if (result === 'sent') form.reset();
    setStatus(result);
  };

  return (
    <form className="form body" onSubmit={submit}>
      <label>{tx(ui.contact.name)}<input name="name" autoComplete="name" required /></label>
      <label>{tx(ui.contact.email)}<input name="email" type="email" autoComplete="email" required /></label>
      <fieldset className="topics">
        <legend>{tx(ui.contact.topic)}</legend>
        {/* The value stays Czech, so the e-mails read the same whatever language the visitor uses */}
        {ui.contact.topics.map((topic) => (
          <label key={topic.cs}><input className="sr" type="radio" name="topic" value={topic.cs} /><span>{tx(topic)}</span></label>
        ))}
      </fieldset>
      <label>{tx(ui.contact.message)}<textarea name="message" rows={5} required /></label>
      <button className="btn" type="submit" disabled={status === 'sending'}>
        {tx(status === 'sending' ? ui.contact.sending : ui.contact.submit)}
      </button>
      {status === 'sent' && <p role="status">{tx(ui.contact.sent)}</p>}
      {(status === 'failed' || status === 'noId') && <p role="alert">{tx(ui.contact[status])}</p>}
    </form>
  );
}
