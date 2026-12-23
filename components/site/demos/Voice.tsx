'use client';
import { useEffect, useRef, useState } from 'react';
import type { Text } from '@/config/site';
import { useText } from '../useText';

interface Clip { file: string; title: Text; text: string; peaks: number[] }

export const clips: Clip[] = [
  {
    file: 'privitani',
    title: { cs: 'Návrat od oběda', en: 'Back from lunch' },
    text: 'Welcome back, sir. While you were away, seven sessions finished their work, two have questions, and one appears to be asleep. I believe that makes it the most human of the group.',
    peaks: [83, 63, 53, 48, 47, 10, 0, 0, 90, 42, 39, 54, 35, 20, 85, 33, 60, 26, 35, 32, 27, 27, 3, 1, 36, 30, 43, 77, 46, 14, 20, 30, 32, 25, 17, 23, 26, 14, 1, 0, 82, 66, 34, 25, 65, 32, 43, 35, 41, 29, 30, 16, 25, 4, 0, 0],
  },
  {
    file: 'cerveny-build',
    title: { cs: 'Spadlý build', en: 'Broken build' },
    text: 'I’m afraid the build is red, sir. A minor complication. I have taken the liberty of finding the cause. It was you.',
    peaks: [62, 37, 64, 31, 31, 20, 20, 54, 56, 39, 21, 1, 0, 0, 43, 82, 63, 43, 39, 47, 20, 32, 35, 30, 1, 0, 0, 69, 47, 54, 36, 31, 49, 27, 12, 18, 57, 30, 18, 18, 68, 45, 19, 4, 0, 0, 0, 48, 81, 90, 28, 22, 3, 0, 0, 0],
  },
  {
    file: 'hotovo',
    title: { cs: 'Nasazeno', en: 'Deployed' },
    text: 'Deployment complete. All tests are green. Shall I schedule a code review? No? As you wish, sir.',
    peaks: [57, 88, 90, 34, 32, 42, 34, 3, 0, 66, 73, 59, 59, 36, 29, 38, 27, 3, 0, 0, 0, 54, 84, 34, 59, 23, 21, 16, 42, 36, 20, 11, 12, 1, 0, 0, 0, 0, 0, 53, 82, 36, 3, 0, 0, 59, 66, 24, 56, 59, 34, 28, 3, 0, 0, 0],
  },
];

const play: Text = { cs: 'Přehrát', en: 'Play' };
const pause: Text = { cs: 'Pozastavit', en: 'Pause' };

export function Voice() {
  const tx = useText();
  const audio = useRef<HTMLAudioElement>(null);
  const [current, setCurrent] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!playing) return;
    let frame = requestAnimationFrame(function paint() {
      const el = audio.current;
      if (el?.duration) setProgress(el.currentTime / el.duration);
      frame = requestAnimationFrame(paint);
    });
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  const toggle = (file: string) => {
    const el = audio.current!;
    if (current === file && playing) return el.pause();
    if (current !== file) {
      el.src = `/media/${file}.mp3`;
      setCurrent(file);
      setProgress(0);
    }
    el.play().catch(() => setPlaying(false));
  };

  return (
    <div className="gap">
      <audio
        ref={audio}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => { setPlaying(false); setProgress(0); }}
      />
      {clips.map((clip) => {
        const mine = current === clip.file;
        const on = mine && playing;
        return (
          <div className="line" key={clip.file}>
            <button className="play" type="button" onClick={() => toggle(clip.file)} aria-label={`${tx(on ? pause : play)}: ${tx(clip.title)}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={on ? 'M5 3h5v18H5zM14 3h5v18h-5z' : 'M6 3l15 9-15 9z'} /></svg>
            </button>
            <div>
              <h3>{tx(clip.title)}</h3>
              <div className="bars" aria-hidden="true">
                {clip.peaks.map((p, i) => (
                  <i key={i} className={mine && i < progress * clip.peaks.length ? 'on' : undefined} style={{ height: `${Math.max(6, p)}%` }} />
                ))}
              </div>
              <p lang="en">{clip.text}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
