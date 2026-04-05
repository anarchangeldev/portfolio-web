'use client';

export function CRTOverlay() {
  return (
    <>
      {/* Scanlines + vignette — single element, no SVG filter */}
      <div className="crt-overlay" aria-hidden="true" />

      {/* Subtle screen flicker */}
      <div className="crt-flicker-layer" aria-hidden="true" />
    </>
  );
}
