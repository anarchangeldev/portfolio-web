'use client';
import { useState, useEffect } from 'react';

export function CRTOverlay() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  if (!isDesktop) return null;

  return (
    <>
      {/* Scanlines + vignette — single element, no SVG filter */}
      <div className="crt-overlay" aria-hidden="true" />

      {/* Subtle screen flicker */}
      <div className="crt-flicker-layer" aria-hidden="true" />
    </>
  );
}
