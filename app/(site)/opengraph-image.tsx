import { ImageResponse } from 'next/og';
import { projects, ui } from '@/config/site';
import { siteConfig } from '@/config/content';

export const alt = `${siteConfig.name}. ${ui.hero.title.en}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// The image renderer has no CSS variables; keep in step with app/(site)/tokens.css
const tones = { sun: '#ffb938', pink: '#f26bb5', cyan: '#4fd6ea', mint: '#5fe39a', violet: '#b68cff', coral: '#ff8f6b', ink: '#0d1017' };

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ background: tones.sun, color: tones.ink, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72 }}>
        <div style={{ display: 'flex', fontSize: 32 }}>anarchangel.cz</div>
        <div style={{ display: 'flex', fontSize: 84, lineHeight: 1.1, maxWidth: 960 }}>{ui.hero.title.en}</div>
        <div style={{ display: 'flex', gap: 20 }}>
          {projects.map((p) => <div key={p.slug} style={{ width: 72, height: 72, borderRadius: 20, border: `6px solid ${tones.ink}`, background: tones[p.tone] }} />)}
        </div>
      </div>
    ),
    size,
  );
}
