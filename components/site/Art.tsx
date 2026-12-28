import { useId, type ReactNode } from 'react';
import type { Listed, Slug } from '@/config/site';

const WAVE = [18, 40, 72, 110, 64, 132, 88, 150, 96, 126, 58, 104, 70, 36, 20];

/** Icon of HashHeater without its background. The page shows it more than once, so the gradients need their own ids. */
function Flame() {
  const id = useId();
  const gradient = (name: string, from: string, to: string) => (
    <linearGradient id={id + name} x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stopColor={`var(--${from})`} />
      <stop offset="1" stopColor={`var(--${to})`} />
    </linearGradient>
  );
  return (
    <g transform="translate(72 8) scale(.172)">
      <defs>
        {gradient('outer', 'fire', 'fire-deep')}
        {gradient('mid', 'glow', 'ember')}
        {gradient('core', 'spark', 'spark-deep')}
      </defs>
      <path fill={`url(#${id}outer)`} d="M512 140c40 120 190 200 230 360 36 146-60 330-230 330S246 646 282 500c22-90 90-140 110-220 50 60 60 120 50 170 70-70 90-190 70-310z" />
      <path fill={`url(#${id}mid)`} d="M512 380c30 80 130 130 150 240 20 104-48 196-150 196s-170-92-150-196c14-70 66-100 80-150 30 40 36 80 30 112 46-50 60-130 40-202z" />
      <path fill={`url(#${id}core)`} d="M512 580c20 50 80 80 86 140 6 56-36 96-86 96s-92-40-86-96c6-50 40-70 50-100 16 22 20 44 18 62 26-30 30-70 18-102z" />
      <g fill="var(--glow)" opacity=".9">
        <rect x="352" y="860" width="320" height="22" rx="11" />
        <rect x="392" y="896" width="240" height="18" rx="9" opacity=".6" />
      </g>
    </g>
  );
}

/** Illustrations on a 320 × 200 canvas; the background comes from the parent's tone. */
const art: Record<Listed['id'], ReactNode> = {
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
  avitus: (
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
  hashheater: <Flame />,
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
  dl: (
    <>
      <rect x="52" y="30" width="216" height="140" rx="18" fill="var(--ink)" />
      <path d="M160 50v46m-20-18l20 20 20-20" stroke="var(--sun)" strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="76" y="126" width="168" height="18" rx="9" fill="var(--night-rule)" />
      <rect x="76" y="126" width="112" height="18" rx="9" fill="var(--mint)" />
    </>
  ),
};

/** Where the narrow picture starts inside the wide one; dive.ts lines the two up. */
const iconX: Partial<Record<Slug, number>> = { tabule: 236 };

/** Wide variants (640 × 200) for the double tile. */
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
};

export function Art({ slug, isWide, className }: { slug: Listed['id']; isWide?: boolean; className?: string }) {
  return (
    <svg
      viewBox={isWide ? '0 0 640 200' : '0 0 320 200'}
      // a low tile may cut the trunk of the tree, never its top
      preserveAspectRatio={isWide ? 'xMidYMid meet' : slug === 'avitus' ? 'xMidYMin slice' : 'xMidYMid slice'}
      className={className}
      data-icon-x={isWide ? iconX[slug as Slug] : undefined}
      aria-hidden="true"
    >
      {isWide ? wide[slug as Slug] : art[slug]}
    </svg>
  );
}

export const hasWide = (slug: Slug) => slug in wide;
