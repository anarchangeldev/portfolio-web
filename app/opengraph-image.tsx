import { ImageResponse } from 'next/og';
import { siteConfig } from '@/config/content';
import { translations } from '@/lib/translations';
import { themes } from '@/lib/themes';

export const runtime = 'edge';
export const alt = `${siteConfig.nickname} — ${siteConfig.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Always English for the OG image
const t = translations.en;

// Pull colours from the canonical matrix theme definition — no hardcoding
const c = themes.find((th) => th.id === 'matrix')!.colors;

export default function Image() {
  const typewriterLines = [
    `> ${t.site.jobTitle}`,
    `> Java · TypeScript · ${siteConfig.location}`,
  ];

  return new ImageResponse(
    (
      <div
        style={{
          background: c.bg,
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px',
          fontFamily: 'monospace',
          position: 'relative',
        }}
      >
        {/* Scanlines */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)',
            display: 'flex',
          }}
        >{' '}</div>

        {/* Vignette */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at 50% 50%, transparent 45%, rgba(0,0,0,0.65) 100%)',
            display: 'flex',
          }}
        >{' '}</div>

        {/* Terminal card */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            border: `1px solid ${c.border}`,
            background: c.surface,
            width: '100%',
            maxWidth: '1020px',
            position: 'relative',
          }}
        >
          {/* Title bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '14px 20px',
              borderBottom: `1px solid ${c.border}`,
            }}
          >
            <div style={{ display: 'flex', gap: '8px' }}>
              <div style={{ width: 14, height: 14, borderRadius: '50%', background: 'rgba(239,68,68,0.7)', display: 'flex' }}>{' '}</div>
              <div style={{ width: 14, height: 14, borderRadius: '50%', background: 'rgba(250,204,21,0.7)', display: 'flex' }}>{' '}</div>
              <div style={{ width: 14, height: 14, borderRadius: '50%', background: 'rgba(34,197,94,0.7)', display: 'flex' }}>{' '}</div>
            </div>
            <div style={{ flex: 1, textAlign: 'center', color: c.muted, fontSize: 16, display: 'flex', justifyContent: 'center' }}>
              {siteConfig.nickname}@portfolio:~$
            </div>
          </div>

          {/* Body */}
          <div style={{ padding: '40px 48px', display: 'flex', flexDirection: 'column' }}>
            {/* Command */}
            <div style={{ color: c.muted, fontSize: 18, marginBottom: 16, display: 'flex' }}>
              $ whoami --verbose
            </div>

            {/* Name */}
            <div
              style={{
                color: c.primary,
                fontSize: 72,
                fontWeight: 700,
                lineHeight: 1,
                marginBottom: 8,
                display: 'flex',
                textShadow: `0 0 30px ${c.primary}55`,
              }}
            >
              {siteConfig.name}
            </div>

            {/* Alias */}
            <div style={{ fontSize: 24, marginBottom: 28, display: 'flex' }}>
              <span style={{ color: c.muted }}>~/</span>
              <span style={{ color: c.secondary }}>{siteConfig.nickname}</span>
            </div>

            {/* Typewriter lines */}
            <div style={{ display: 'flex', flexDirection: 'column', marginBottom: 32 }}>
              {typewriterLines.map((line, i) => (
                <div key={i} style={{ color: c.secondary, fontSize: 22, display: 'flex', marginBottom: 6 }}>
                  {line}
                </div>
              ))}
            </div>

            {/* Social links */}
            <div style={{ display: 'flex' }}>
              <div
                style={{
                  padding: '8px 20px',
                  border: `1px solid ${c.border}`,
                  color: c.muted,
                  fontSize: 16,
                  display: 'flex',
                  marginRight: 16,
                }}
              >
                [ github↗ ]
              </div>
              <div
                style={{
                  padding: '8px 20px',
                  border: `1px solid ${c.border}`,
                  color: c.muted,
                  fontSize: 16,
                  display: 'flex',
                }}
              >
                [ linkedin↗ ]
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
