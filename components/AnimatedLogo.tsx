'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { usePathname } from 'next/navigation';

const SCRAMBLE_CHARS = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`0123456789abcdefghijklmnopqrstuvwxyz';
const RESOLVE_INTERVAL = 30;
const SCRAMBLE_INTERVAL = 50;
const INITIAL_DELAY = 200;
const PATH_TYPE_SPEED = 40; // ms per character when typing path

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
  const pathname = usePathname();
  const fullBase = `${prefix}${text}`;
  const [displayed, setDisplayed] = useState(fullBase);
  const [pathSuffix, setPathSuffix] = useState('');
  const hasAnimated = useRef(false);

  // Compute the path suffix to display (e.g. "/about", "/projects")
  const targetSuffix = pathname.replace('/terminal', '');

  // Decode animation on first load
  const animate = useCallback(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    let resolvedCount = 0;
    const totalChars = fullBase.length;

    const scrambleTimer = setInterval(() => {
      setDisplayed(
        fullBase
          .split('')
          .map((ch, i) => (i < resolvedCount ? ch : randomChar()))
          .join('')
      );
    }, SCRAMBLE_INTERVAL);

    const resolveTimeout = setTimeout(() => {
      const resolveTimer = setInterval(() => {
        resolvedCount++;
        if (resolvedCount >= totalChars) {
          clearInterval(resolveTimer);
          clearInterval(scrambleTimer);
          setDisplayed(fullBase);
        }
      }, RESOLVE_INTERVAL);
    }, INITIAL_DELAY);

    return () => {
      clearInterval(scrambleTimer);
      clearTimeout(resolveTimeout);
    };
  }, [fullBase]);

  useEffect(() => {
    const key = 'logo-decoded';
    if (typeof window !== 'undefined' && sessionStorage.getItem(key)) {
      setDisplayed(fullBase);
      hasAnimated.current = true;
      return;
    }

    const cleanup = animate();

    const markDone = setTimeout(() => {
      try { sessionStorage.setItem(key, '1'); } catch {}
    }, INITIAL_DELAY + fullBase.length * RESOLVE_INTERVAL + 100);

    return () => {
      cleanup?.();
      clearTimeout(markDone);
    };
  }, [animate, fullBase]);

  // Type out the path suffix when navigating
  useEffect(() => {
    if (!targetSuffix) {
      setPathSuffix('');
      return;
    }

    let i = 0;
    setPathSuffix('');
    const timer = setInterval(() => {
      i++;
      setPathSuffix(targetSuffix.slice(0, i));
      if (i >= targetSuffix.length) clearInterval(timer);
    }, PATH_TYPE_SPEED);

    return () => clearInterval(timer);
  }, [targetSuffix]);

  // Split displayed text into prefix + rest for styling
  const displayedPrefix = displayed.slice(0, prefix.length);
  const displayedText = displayed.slice(prefix.length);

  return (
    <span className={className}>
      <span className={prefixClassName}>{displayedPrefix}</span>
      {displayedText}
      {pathSuffix && (
        <span className="hidden lg:inline text-[var(--muted)]">{pathSuffix}</span>
      )}
    </span>
  );
}
