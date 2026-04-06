@AGENTS.md

# Portfolio — Claude Code context

> **Maintenance note:** Keep this file up to date. When adding components, hooks, config keys, CSS patterns, or architectural decisions, add a brief note here so future sessions have accurate context. Not every detail — just things that aren't obvious from reading the code.

> **Roadmap:** All planned features, the multi-page architecture plan, and the feature-flag inventory live in **`.claude/ROADMAP.md`**. Read it at the start of any session involving new features or structural changes. Update it whenever a planned item is completed or a new one is added.

> **Deployments:** NEVER run `vercel --prod`. Always use `vercel` (preview only). The user promotes to production themselves.

> **Config reuse:** Always import from existing config/lib files (`config/content.ts`, `lib/themes.ts`, `lib/translations.ts`, etc.) rather than duplicating values. If a value is needed somewhere new, export it from its canonical source — never copy-paste constants.

Personal portfolio for Lukáš Petráček (anarchangel). Next.js 16, TypeScript, Tailwind CSS v4, App Router. Currently a single-page site — planned migration to multi-page (`/`, `/about`, `/projects`, `/blog`). TUI/terminal aesthetic and 5 runtime color themes.

## Commands

```bash
npm run dev      # dev server at localhost:3000
npm run build    # production build (requires Node 20+)
npm run lint     # ESLint
```

Node.js 20+ required.

## Content & config

All user-facing data lives in **`config/content.ts`**. Do not hardcode content inside components.

```
siteConfig.name / nickname / location
siteConfig.socials.github / linkedin
siteConfig.languages[]        — { name, level }
siteConfig.skills[]           — { category, items: [{ name, percent? }] }
siteConfig.projects[]         — { name, description, tags, repoUrl?, liveUrl? }
siteConfig.experience[]       — { name, logo, role, period?, stack[], description,
                                   descriptionKey?, url?, main? }
```

`animationConfig` (also in `config/content.ts`) centralises every timing value site-wide:
- `animationConfig.boot.*` — all boot screen phase durations
- `animationConfig.commandTyping.charMs` — ms per character for section command typing

`commentPrefix` (also `config/content.ts`) — the `//` prefix used before comment-style lines in the TUI aesthetic.

## Localization

Two languages: English (`en`) and Czech (`cs`). Client-side only — no URL changes, no SSR routing.

- **All UI strings:** `lib/translations.ts` — `Translations` type + `en`/`cs` objects
- **Locale type/list:** `lib/locales.ts`
- **Context:** `components/LocaleProvider.tsx` — `localStorage('locale')`, `useLocale()` hook
- **Switcher:** `components/LocaleSwitcher.tsx` — `[EN]` `[CS]` in Navbar

```tsx
'use client';
import { useLocale } from './LocaleProvider';
const { t, locale } = useLocale();
```

**Translated:** nav labels, bio, job title, about labels, scroll hint, contact form, projects empty state, experience descriptions (`t.experience.descriptions[key]`).
**Stays English (TUI aesthetic):** terminal commands, file names, social labels, `> Exit code: 0`.

Experience descriptions are keyed: add a `descriptionKey` on the experience entry and matching entries in `translations.ts` under `experience.descriptions`.

## Themes

Five themes defined as CSS custom properties set via `data-theme` on `<html>`.

**Required variables:** `--bg` `--surface` `--primary` `--secondary` `--accent` `--border` `--muted` `--text-body`

- **Registry:** `lib/themes.ts` — `{ id, label, preview }`
- **Variables:** `app/globals.css` — `[data-theme="id"] { ... }`
- **State:** `components/ThemeProvider.tsx` — reads/writes localStorage

Never use Tailwind colour utilities (`text-green-500`) for themed colours. Always use `text-[var(--primary)]` etc.

## Component conventions

- **`'use client'`** on any component using hooks or browser APIs. Currently: `Hero`, `Skills`, `Contact`, `Navbar`, `ThemeProvider`, `ThemeSwitcher`, `LocaleProvider`, `LocaleSwitcher`, `Experience`, `BootScreen`, `CRTOverlay`, `ScrollBar`
- **Server components** (no directive): `About`, `Projects`, `TerminalChrome`
- **Font:** always `font-mono` — entire site uses JetBrains Mono
- **Icons:** Unicode only (↗ ▾ ✓ ▌ ≡ ✕ █ │ ■ □ ▲ ▼ etc.) — no icon libraries
- **Border radius:** none — sharp corners are intentional

## CSS patterns

All animations and global styles live in `app/globals.css`. Do not add component-scoped CSS files.

**Keyframe inventory:**
- `blink` — cursor blink
- `crt-expand` / `crt-collapse` — boot screen CRT power on/off (clip-path)
- `crt-beam-fade` / `crt-fade-out` / `crt-blast` / `crt-flicker` — boot screen effects
- `carousel-slide-{out-left,out-right,in-right,in-left}` — mobile single-slot full-width slide
- `carousel-shift-{out-left,out-right,in-right,in-left}` — desktop 3-slot 1-slot-width slide (33.333%)

**Persistent overlays:**
- `.crt-overlay` — scanlines + vignette, `z-index: 30`, no media query (all devices)
- `.crt-flicker-layer` — opacity flicker, `z-index: 29`

**Scrollbar:** desktop hides native scrollbar (`scrollbar-width: none` / `::-webkit-scrollbar { display: none }`) and replaces it with the `<ScrollBar />` ASCII component.

## Z-index layering

| Layer | z-index | Notes |
|---|---|---|
| Page content | default | |
| CRT overlay | 30 / 29 | above content |
| Navbar | 40 | above CRT overlay |
| ScrollBar | 200 | above navbar |
| BootScreen | 10000 | above everything |

## Key hooks & utilities

- **`lib/useCommandTyping.ts`** — `useCommandTyping(command, speed?)` — types a command string when the element scrolls into view (IntersectionObserver, threshold 0.3, fires once). Returns `{ ref, displayed, done }`. Used in every section to type the section command before fading in content.
- **`lib/useTypewriter.ts`** — lower-level typewriter; prefer `useCommandTyping` for section headers.

## Sections and their commands

| Section | Command typed |
|---|---|
| About | `$ whoami` |
| Skills | `$ ls -la skills/` |
| Experience | `$ cat experience.log` |
| Projects | `$ ls projects/` |
| Contact | `$ ./send_message.sh` |

Content fades in (`opacity-0 → opacity-100`, `transition-opacity duration-500`) only after `done === true`.

## Experience carousel

- `main: true` on an experience entry makes it the default selection (falls back to last entry).
- Desktop: 3-slot infinite carousel. Center = active. Side slots navigate left/right. Whole row shifts 1 slot using `carousel-shift-*` keyframes.
- Mobile: single-slot carousel with dot indicators.
- Animation state: `activeIdx` updates immediately; `prevIdx` holds the outgoing index during the `ANIM_MS` (300ms) transition; `busyRef` guards against double-firing.

## Boot screen

`components/BootScreen.tsx` — session-gated via `sessionStorage('crt-booted')`. Skipped on repeat visits within the same session.

Phase machine: `crt-on` → `typing` → `crt-off` → `done` (returns null).
- Outer container: `background: #000` (not `var(--bg)`) so the CRT expand is visible.
- Inner screen div: starts `clip-path: inset(50% 0)`, expands via `crt-expand` animation.
- All timings come from `animationConfig.boot`.

## Projects section

Controlled by the `show-projects` Vercel feature flag (`lib/flags.ts`). Default is `false` (hidden). Toggle in the Vercel dashboard or via the Vercel Toolbar. The flag is exposed at `/.well-known/vercel/flags` (rewritten from `/api/vercel-flags/route.ts`).

## Feature flags

Defined in `lib/flags.ts` using `flags/next` + `@flags-sdk/vercel`. Discovery endpoint: `app/api/vercel-flags/route.ts`, rewritten via `next.config.ts`.

**Critical:** Never add a `decide()` function alongside `adapter: vercelAdapter()` — `decide` takes precedence and will bypass the adapter entirely, hardwiring the flag value.

Full flag inventory (including planned flags) in `.claude/ROADMAP.md`.

| Flag key | Default | Effect |
|---|---|---|
| `show-whoami` | `true` | Shows/hides the About section |
| `show-skills` | `true` | Shows/hides the Skills section |
| `show-experience` | `true` | Shows/hides the Experience section |
| `show-projects` | `false` | Shows/hides the Projects section |
| `show-contact` | `true` | Shows/hides the Contact section |

## Environment

`.env.local` (gitignored):
```
NEXT_PUBLIC_FORMSPREE_ID=xeeppoqk
FLAGS_SECRET=<random base64url — mirror in Vercel project settings>
```

Use `NEXT_PUBLIC_` prefix for any client-side env var. Mirror in Vercel project settings for production.

## Deployment

Vercel. Auto-deploys from `main` branch.
