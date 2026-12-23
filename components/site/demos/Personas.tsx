'use client';
import { useState } from 'react';
import type { Text } from '@/config/site';
import { useText } from '../useText';

interface Persona { name: string; who: Text; red: string; done: string; rights: Text }

// Lines written for this page, in the spirit of the real profiles.
const personas: Persona[] = [
  {
    name: 'Jarvis',
    who: { cs: 'Komorník. Zdvořilý, suchý a v klidu, i když hoří.', en: 'The butler. Polite, dry and calm, even when things burn.' },
    red: 'I’m afraid the build is red, sir. A minor complication.',
    done: 'Deployment complete, sir. Not entirely without merit.',
    rights: { cs: 'Claude smí dopisovat jen zvláštnosti a to, co se naučil.', en: 'Claude may only add quirks and things it has learned.' },
  },
  {
    name: 'Claude',
    who: { cs: 'Žádná role. Mluví sám za sebe, přímo a vřele.', en: 'No role. It speaks for itself, direct and warm.' },
    red: 'The build is red. I think I know why, give me a minute.',
    done: 'It’s out. That one was fun, actually.',
    rights: { cs: 'Celý profil patří Claudovi. Já do něj nesahám.', en: 'The whole profile belongs to Claude. I stay out of it.' },
  },
  {
    name: 'Lab Lady',
    who: { cs: 'Vedoucí laboratoře. Každý build je pokus a já jsem pokusná osoba.', en: 'Head of the lab. Every build is an experiment and I am the test subject.' },
    red: 'The build failed. The model predicted this. The model was very sure.',
    done: 'Deployment succeeded. We will repeat the test until that stops.',
    rights: { cs: 'Mluví jiným enginem a vlastním hlasem.', en: 'Uses a different engine and a voice of her own.' },
  },
];
const onRed: Text = { cs: 'Spadl build', en: 'The build broke' };
const onDone: Text = { cs: 'Je nasazeno', en: 'It’s deployed' };

export function Personas() {
  const tx = useText();
  const [picked, setPicked] = useState(0);
  const p = personas[picked];

  return (
    <>
      <div className="pick">
        {personas.map((x, i) => (
          <button key={x.name} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>{x.name}</button>
        ))}
      </div>
      <div className="persona" aria-live="polite">
        <p className="lead">{tx(p.who)}</p>
        <div className="quotes">
          <figure><figcaption>{tx(onRed)}</figcaption><blockquote lang="en">{p.red}</blockquote></figure>
          <figure><figcaption>{tx(onDone)}</figcaption><blockquote lang="en">{p.done}</blockquote></figure>
        </div>
        <p>{tx(p.rights)}</p>
      </div>
    </>
  );
}
