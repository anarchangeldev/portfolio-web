import type { ReactNode } from 'react';
import type { Slug } from '@/config/site';

const WAVE = [18, 40, 72, 110, 64, 132, 88, 150, 96, 126, 58, 104, 70, 36, 20];

/** Illustrations on a 320 × 200 canvas; the background comes from the parent's tone. */
const art: Record<Slug, ReactNode> = {
  tabule: (
    <>
      <rect x="20" y="14" width="280" height="172" rx="20" fill="var(--ink)" />
      <g fill="var(--night)">
        <rect x="36" y="32" width="76" height="136" rx="10" />
        <rect x="122" y="32" width="76" height="136" rx="10" />
        <rect x="208" y="32" width="76" height="136" rx="10" />
      </g>
      <rect x="44" y="42" width="60" height="34" rx="7" fill="var(--pink)" />
      <rect x="44" y="84" width="60" height="34" rx="7" fill="var(--calm)" />
      <rect x="130" y="42" width="60" height="34" rx="7" fill="var(--cyan)" />
      <rect x="216" y="42" width="60" height="34" rx="7" fill="var(--mint)" />
      <rect x="216" y="84" width="60" height="34" rx="7" fill="var(--mint)" />
      <rect x="142" y="100" width="66" height="36" rx="7" fill="var(--sun)" transform="rotate(-9 175 118)" />
    </>
  ),
  jarvis: (
    <g fill="var(--cyan)">
      {WAVE.map((h, i) => (
        <rect key={i} x={44 + i * 16} y={100 - h / 2} width="9" height={h} rx="4.5" />
      ))}
    </g>
  ),
  matrikar: (
    <>
      <path d="M160 240V112M160 150C120 150 96 130 96 96M160 138c40 0 64-18 64-50M160 118V62" stroke="var(--ink)" strokeWidth="9" fill="none" strokeLinecap="round" />
      <g fill="var(--paper)" stroke="var(--ink)" strokeWidth="6">
        <circle cx="96" cy="82" r="24" />
        <circle cx="160" cy="48" r="28" />
        <circle cx="224" cy="76" r="24" />
      </g>
    </>
  ),
  tokward: (
    <>
      <rect x="92" y="28" width="136" height="136" rx="20" fill="var(--ink)" />
      <rect x="106" y="42" width="108" height="108" rx="12" fill="var(--night-rule)" />
      <circle cx="160" cy="96" r="34" fill="var(--sun)" />
      <circle cx="160" cy="86" r="9" fill="var(--ink)" />
      <path d="M154 90h12l5 26h-22z" fill="var(--ink)" />
      <path d="M112 162v14M208 162v14" stroke="var(--ink)" strokeWidth="14" />
    </>
  ),
  sidequest: (
    <>
      <g fill="var(--ink)">
        <rect x="52" y="36" width="66" height="128" rx="12" />
        <rect x="127" y="36" width="66" height="128" rx="12" />
        <rect x="202" y="36" width="66" height="128" rx="12" />
      </g>
      <g fill="var(--paper)">
        <rect x="61" y="48" width="48" height="26" rx="6" />
        <rect x="61" y="82" width="48" height="26" rx="6" />
        <rect x="211" y="48" width="48" height="26" rx="6" />
      </g>
      <rect x="140" y="60" width="54" height="30" rx="6" fill="var(--sun)" transform="rotate(-8 167 75)" />
    </>
  ),
  server: (
    <>
      <g fill="var(--ink)">
        <rect x="70" y="34" width="180" height="38" rx="9" />
        <rect x="70" y="81" width="180" height="38" rx="9" />
        <rect x="70" y="128" width="180" height="38" rx="9" />
      </g>
      <g fill="var(--mint)">
        <circle cx="92" cy="53" r="7" />
        <circle cx="92" cy="100" r="7" />
        <circle cx="92" cy="147" r="7" />
      </g>
      <path d="M160 53h68M160 100h68M160 147h68" stroke="var(--on-ink-muted)" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  portfolio: (
    <>
      <rect x="62" y="34" width="196" height="132" rx="14" fill="var(--ink)" />
      <path d="M84 66l16 14-16 14" stroke="var(--mint)" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="112" y="88" width="34" height="9" rx="4.5" fill="var(--mint)" />
      <rect x="84" y="116" width="118" height="9" rx="4.5" fill="var(--on-ink-muted)" />
      <rect x="84" y="136" width="78" height="9" rx="4.5" fill="var(--on-ink-muted)" />
    </>
  ),
};

/** Where the narrow picture starts inside the wide one; dive.ts lines the two up. */
const iconX: Partial<Record<Slug, number>> = { tabule: 236, portfolio: -24 };

/** Wide variants (640 × 200) for the two double tiles. */
const wide: Partial<Record<Slug, ReactNode>> = {
  tabule: (
    <>
      <path d="M118 100L262 46M118 100L262 100M118 100L262 154" stroke="var(--ink)" strokeWidth="4" strokeDasharray="8 9" />
      <rect x="62" y="44" width="112" height="112" rx="26" fill="var(--ink)" />
      {(['pink', 'cyan', 'mint', 'sun'] as const).map((tone, i) => {
        const x = 95 + (i % 2) * 46;
        const y = 77 + Math.floor(i / 2) * 46;
        return (
          <g key={tone} transform={`rotate(${[0, 70, -50, 140][i]} ${x} ${y})`}>
            <circle cx={x} cy={y} r="17" fill="var(--night-rule)" />
            <rect x={x - 2} y={y - 14} width="4" height="12" rx="2" fill={`var(--${tone})`} />
          </g>
        );
      })}
      <g transform={`translate(${iconX.tabule})`}>{art.tabule}</g>
      <g transform="translate(236)">
        <rect x="312" y="54" width="60" height="34" rx="7" fill="var(--calm)" transform="rotate(7 342 71)" />
        <rect x="316" y="112" width="60" height="34" rx="7" fill="var(--pink)" transform="rotate(-6 346 129)" />
      </g>
    </>
  ),
  portfolio: (
    <>
      <g transform={`translate(${iconX.portfolio})`}>{art.portfolio}</g>
      <path d="M262 100h64m-20-18l20 18-20 18" stroke="var(--ink)" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="356" y="34" width="196" height="132" rx="14" fill="var(--sun)" />
      <circle cx="502" cy="86" r="28" fill="var(--pink)" />
      <rect x="376" y="62" width="82" height="16" rx="8" fill="var(--ink)" />
      <rect x="376" y="88" width="58" height="16" rx="8" fill="var(--ink)" />
      <rect x="376" y="126" width="156" height="22" rx="8" fill="var(--cyan)" />
    </>
  ),
};

export function Art({ slug, isWide, className }: { slug: Slug; isWide?: boolean; className?: string }) {
  return (
    <svg
      viewBox={isWide ? '0 0 640 200' : '0 0 320 200'}
      preserveAspectRatio={isWide ? 'xMidYMid meet' : 'xMidYMid slice'}
      className={className}
      data-icon-x={isWide ? iconX[slug] : undefined}
      aria-hidden="true"
    >
      {isWide ? wide[slug] : art[slug]}
    </svg>
  );
}

export const hasWide = (slug: Slug) => slug in wide;
