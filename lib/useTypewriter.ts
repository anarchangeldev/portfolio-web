'use client';
import { useState, useEffect } from 'react';

export function useTypewriter(
  lines: string[],
  speed = 40,
  lineDelay = 400,
  resetKey?: string,
) {
  const [completedLines, setCompletedLines] = useState<string[]>([]);
  const [currentTyping, setCurrentTyping] = useState('');
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDone, setIsDone] = useState(false);

  // Reset animation when resetKey changes (e.g. locale switch)
  useEffect(() => {
    if (resetKey === undefined) return;
    setCompletedLines([]);
    setCurrentTyping('');
    setLineIdx(0);
    setCharIdx(0);
    setIsDone(false);
  }, [resetKey]);

  useEffect(() => {
    if (lineIdx >= lines.length) {
      setIsDone(true);
      return;
    }

    const line = lines[lineIdx];

    if (charIdx < line.length) {
      const t = setTimeout(() => {
        setCurrentTyping(line.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      }, speed);
      return () => clearTimeout(t);
    }

    // Line complete — pause, then advance to next
    const t = setTimeout(() => {
      setCompletedLines((prev) => [...prev, line]);
      setCurrentTyping('');
      setLineIdx((l) => l + 1);
      setCharIdx(0);
    }, lineDelay);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lineIdx, charIdx, speed, lineDelay]);

  return { completedLines, currentTyping, isDone };
}
