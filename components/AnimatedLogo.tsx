'use client';
import { useState, useEffect, useRef, useCallback } from 'react';

const SCRAMBLE_CHARS = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`0123456789abcdefghijklmnopqrstuvwxyz';
const RESOLVE_INTERVAL = 30; // ms between each character resolving
const SCRAMBLE_INTERVAL = 50; // ms between scramble frame updates
const INITIAL_DELAY = 200; // ms before resolve starts (pure scramble phase)

function randomChar(): string {
  return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
}

interface AnimatedLogoProps {
  text: string;
  prefix?: string;
  className?: string;
  prefixClassName?: string;
}

export function AnimatedLogo({
  text,
  prefix = '~/',
  className = '',
  prefixClassName = '',
}: AnimatedLogoProps) {
  const fullText = `${prefix}${text}`;
  const [displayed, setDisplayed] = useState(fullText);
  const [resolved, setResolved] = useState(false);
  const hasAnimated = useRef(false);

  const animate = useCallback(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    let resolvedCount = 0;
    const totalChars = fullText.length;

    // Phase 1: Pure scramble (all characters random)
    const scrambleTimer = setInterval(() => {
      setDisplayed(
        fullText
          .split('')
          .map((ch, i) => (i < resolvedCount ? ch : randomChar()))
          .join('')
      );
    }, SCRAMBLE_INTERVAL);

    // Phase 2: Resolve one character at a time from left to right
    const resolveTimeout = setTimeout(() => {
      const resolveTimer = setInterval(() => {
        resolvedCount++;
        if (resolvedCount >= totalChars) {
          clearInterval(resolveTimer);
          clearInterval(scrambleTimer);
          setDisplayed(fullText);
          setResolved(true);
        }
      }, RESOLVE_INTERVAL);
    }, INITIAL_DELAY);

    return () => {
      clearInterval(scrambleTimer);
      clearTimeout(resolveTimeout);
    };
  }, [fullText]);

  useEffect(() => {
    // Check sessionStorage so the decode only plays once per session
    // (boot screen already plays per session — logo should match)
    const key = 'logo-decoded';
    if (typeof window !== 'undefined' && sessionStorage.getItem(key)) {
      setDisplayed(fullText);
      setResolved(true);
      hasAnimated.current = true;
      return;
    }

    const cleanup = animate();

    // Mark as decoded after animation
    const markDone = setTimeout(() => {
      try {
        sessionStorage.setItem(key, '1');
      } catch {
        // Ignore storage errors
      }
    }, INITIAL_DELAY + fullText.length * RESOLVE_INTERVAL + 100);

    return () => {
      cleanup?.();
      clearTimeout(markDone);
    };
  }, [animate, fullText]);

  // Split displayed text back into prefix + rest for styling
  const displayedPrefix = displayed.slice(0, prefix.length);
  const displayedText = displayed.slice(prefix.length);

  return (
    <span
      className={className}
      // Fixed width based on character count — prevents layout shift
      style={{ display: 'inline-block', minWidth: `${fullText.length}ch` }}
    >
      <span className={prefixClassName}>{displayedPrefix}</span>
      {displayedText}
      {resolved && (
        <span className="cursor-blink ml-0.5 text-[var(--primary)]">▌</span>
      )}
    </span>
  );
}
