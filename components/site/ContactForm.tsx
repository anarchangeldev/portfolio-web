'use client';
import { ui } from '@/config/site';
import { SendForm } from './SendForm';
import { useText } from './useText';

function subject(data: FormData) {
  const topic = data.get('topic');
  return topic ? `Web: ${topic}` : undefined;
}

export function ContactForm() {
  const tx = useText();
  return (
    <SendForm subject={subject}>
      <fieldset className="topics">
        <legend>{tx(ui.contact.topic)}</legend>
        {/* The value stays Czech, so the e-mails read the same whatever language the visitor uses */}
        {ui.contact.topics.map((topic) => (
          <label key={topic.cs}><input className="sr" type="radio" name="topic" value={topic.cs} /><span>{tx(topic)}</span></label>
        ))}
      </fieldset>
      <label>{tx(ui.contact.message)}<textarea name="message" rows={5} required /></label>
    </SendForm>
  );
}
