'use client';
import { useState, useEffect } from 'react';
import { siteConfig, animationConfig } from '@/config/content';

const { boot } = animationConfig;

const BOOT_LINES = [
  'TERMINAL OS v2.3.1',
  'Copyright (C) 2024 ' + siteConfig.nickname + ' systems',
  '',
  'Initializing display...      [OK]',
  'Loading kernel modules...    [OK]',
  'Mounting filesystems...      [OK]',
  'Starting portfolio daemon... [OK]',
  '',
  'Welcome, user.',
];

type Phase = 'crt-on' | 'typing' | 'crt-off' | 'done';

function renderBootLine(line: string) {
  const okIdx = line.indexOf('[OK]');
  if (okIdx === -1) return <span>{line || '\u00A0'}</span>;
  return (
    <>
      <span>{line.slice(0, okIdx)}</span>
      <span style={{ color: 'var(--primary)' }}>[OK]</span>
    </>
  );
}

export function BootScreen() {
  const [skip, setSkip] = useState(true);
  const [phase, setPhase] = useState<Phase>('crt-on');
  const [completedLines, setCompletedLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState('');
  const [typingDone, setTypingDone] = useState(false);

  // Session gate — also skip for users who prefer reduced motion
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSkip(true);
      return;
    }
    try {
      if (sessionStorage.getItem('crt-booted')) {
        setSkip(true);
        return;
      }
      sessionStorage.setItem('crt-booted', '1');
    } catch {
      setSkip(true);
      return;
    }
    setSkip(false);
  }, []);

  // crt-on → typing
  useEffect(() => {
    if (skip || phase !== 'crt-on') return;
    const t = setTimeout(() => setPhase('typing'), boot.crtOnMs);
    return () => clearTimeout(t);
  }, [skip, phase]);

  // typing — per-char, per-line state machine
  useEffect(() => {
    if (skip || phase !== 'typing') return;

    let lineIdx = 0;
    let charIdx = 0;
    let timer: ReturnType<typeof setTimeout>;

    function tick() {
      const line = BOOT_LINES[lineIdx];

      if (charIdx < line.length) {
        charIdx++;
        setCurrentLine(line.slice(0, charIdx));
        timer = setTimeout(tick, boot.typingCharMs);
      } else {
        const finishedLine = line;
        setCompletedLines((prev) => [...prev, finishedLine]);
        setCurrentLine('');
        lineIdx++;
        charIdx = 0;

        if (lineIdx >= BOOT_LINES.length) {
          setTypingDone(true);
          return;
        }

        timer = setTimeout(tick, line === '' ? boot.typingBlankLineMs : boot.typingLineMs);
      }
    }

    timer = setTimeout(tick, 0);
    return () => clearTimeout(timer);
  }, [skip, phase]);

  // typing done → pause → crt-off
  useEffect(() => {
    if (!typingDone || phase !== 'typing') return;
    const t = setTimeout(() => setPhase('crt-off'), boot.postTypingPauseMs);
    return () => clearTimeout(t);
  }, [typingDone, phase]);

  // crt-off → done
  useEffect(() => {
    if (skip || phase !== 'crt-off') return;
    const t = setTimeout(() => setPhase('done'), boot.crtOffMs);
    return () => clearTimeout(t);
  }, [skip, phase]);

  if (skip || phase === 'done') return null;

  const showText = phase === 'typing' || phase === 'crt-off';

  return (
    <div
      className="fixed inset-0 font-mono overflow-hidden"
      style={{
        // Pure black — the "screen off" state. Themed bg appears via the expanding inner div.
        background: '#000',
        zIndex: 10000,
        animation: phase === 'crt-off'
          ? `crt-collapse ${boot.collapseDurationS}s ease-in forwards`
          : undefined,
      }}
    >
      {/* ── Screen content: bg + scanlines, expands from beam outward ── */}
      {/*
        During crt-on: starts at clip-path inset(50% 0) = invisible,
        animates to inset(0%) = fully visible. 0.1s delay lets beam show first.
        After phase change: inline clipPath removed → element is fully visible.
      */}
      <div
        className="absolute inset-0"
        style={{
          background: 'var(--bg)',
          ...(phase === 'crt-on' ? {
            clipPath: 'inset(50% 0)',
            animation: `crt-expand ${boot.expandDurationS}s ease-out ${boot.expandDelayS}s forwards`,
          } : {}),
          zIndex: 1,
        }}
      >
        <div className="boot-scanlines" aria-hidden="true" />
      </div>

      {/* ── Power-on beam: bright glowing line at center, fades as screen fills ── */}
      {phase === 'crt-on' && (
        <div
          className="absolute left-0 right-0"
          style={{
            top: '50%',
            transform: 'translateY(-50%)',
            height: '3px',
            background: 'var(--primary)',
            boxShadow:
              '0 0 8px var(--primary), 0 0 30px var(--primary), 0 0 80px var(--primary)',
            animation: `crt-beam-fade ${boot.beamFadeDurationS}s ease-out forwards`,
            zIndex: 3,
          }}
        />
      )}

      {/* ── Flicker ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'rgba(255,255,255,0.012)',
          animation: 'crt-flicker 3s step-end infinite',
          zIndex: 4,
        }}
        aria-hidden="true"
      />

      {/* ── Boot text ── */}
      {showText && (
        <div
          className="absolute inset-0 flex items-start overflow-hidden p-8 pt-16 sm:p-16 sm:pt-24"
          style={{ zIndex: 5 }}
        >
          <div
            className="text-xs sm:text-sm leading-relaxed"
            style={{ color: 'var(--secondary)' }}
          >
            {completedLines.map((line, i) => (
              <p key={i} style={{ whiteSpace: 'pre' }}>
                {renderBootLine(line)}
              </p>
            ))}
            {!typingDone && (
              <p style={{ whiteSpace: 'pre' }}>
                {renderBootLine(currentLine)}
                <span className="cursor-blink">▌</span>
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
