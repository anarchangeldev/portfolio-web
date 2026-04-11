'use client';
import { useState, useEffect, useRef } from 'react';
import { animationConfig } from '@/config/content';

export function useCommandTyping(command: string, speed = animationConfig.commandTyping.charMs) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [started, setStarted] = useState(false);
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let idx = 0;
    let timer: ReturnType<typeof setTimeout>;
    function tick() {
      if (idx >= command.length) {
        setDone(true);
        return;
      }
      idx++;
      setDisplayed(command.slice(0, idx));
      timer = setTimeout(tick, speed);
    }
    timer = setTimeout(tick, 0);
    return () => clearTimeout(timer);
  }, [started, command, speed]);

  return { ref, displayed, done };
}
