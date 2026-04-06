import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'anarchangel — Lukáš Petráček';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0d1117',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '80px',
          fontFamily: 'monospace',
        }}
      >
        {/* Scanline overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)',
          }}
        />
        {/* Vignette */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse at 50% 50%, transparent 50%, rgba(0,0,0,0.6) 100%)',
          }}
        />

        {/* Content */}
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
          <div style={{ color: '#4d7a5c', fontSize: 22, marginBottom: 20, display: 'flex' }}>
            ~/anarchangel
          </div>
          <div
            style={{
              color: '#22c55e',
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.1,
              marginBottom: 24,
              display: 'flex',
            }}
          >
            Lukáš Petráček
          </div>
          <div style={{ color: '#c9d1d9', fontSize: 30, marginBottom: 48, display: 'flex' }}>
            Backend Engineer · Czechia
          </div>
          <div style={{ color: '#4d7a5c', fontSize: 20, display: 'flex', gap: 24 }}>
            <span>Java</span>
            <span style={{ color: '#21262d' }}>·</span>
            <span>Spring Boot</span>
            <span style={{ color: '#21262d' }}>·</span>
            <span>TypeScript</span>
            <span style={{ color: '#21262d' }}>·</span>
            <span>Kubernetes</span>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
