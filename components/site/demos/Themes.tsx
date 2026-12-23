'use client';
import Image from 'next/image';
import { useState } from 'react';
import type { Text } from '@/config/site';
import { useText } from '../useText';

const themes = ['Matrix', 'Claude', 'Dracula', 'Paper'];
const alt: Text = { cs: 'Portfolio v tématu', en: 'The portfolio in the theme' };

export function Themes() {
  const tx = useText();
  const [picked, setPicked] = useState(themes[0]);

  return (
    <>
      <div className="pick">
        {themes.map((name) => (
          <button key={name} type="button" aria-pressed={name === picked} onClick={() => setPicked(name)}>{name}</button>
        ))}
      </div>
      <figure className="gap" style={{ maxWidth: 960 }}>
        <Image src={`/media/web-${picked.toLowerCase()}.webp`} alt={`${tx(alt)} ${picked}`} width={1200} height={760} sizes="(max-width: 960px) 92vw, 960px" />
      </figure>
    </>
  );
}
