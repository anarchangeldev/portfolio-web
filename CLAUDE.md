@AGENTS.md

# Portfolio — Claude Code context

> **Maintenance note:** Keep this file up to date. When adding components, hooks, config keys, CSS patterns, or architectural decisions, add a brief note here so future sessions have accurate context. Not every detail — just things that aren't obvious from reading the code.

> **Roadmap:** All planned features, the multi-page architecture plan, and the feature-flag inventory live in **`.claude/ROADMAP.md`**. Read it at the start of any session involving new features or structural changes. Update it whenever a planned item is completed or a new one is added.

> **Deployments:** Pushing to `devel` auto-deploys a Vercel preview. Pushing to `main` auto-deploys to production. NEVER run `vercel --prod`. You can run `vercel` for a manual preview deploy, but pushing to `devel` is usually enough. The user promotes devel → main for production.

> **Config reuse:** Always import from existing config/lib files (`config/content.ts`, `lib/themes.ts`, `lib/translations.ts`, etc.) rather than duplicating values. If a value is needed somewhere new, export it from its canonical source — never copy-paste constants.

> **Vercel flags & features:** Prefer Vercel feature flags for any toggleable or configurable behaviour — not just booleans, also string/number flags (e.g. default theme). Use `@vercel/speed-insights` for Web Vitals, `@vercel/analytics` for page views. Explore Edge Config for dynamic site settings. Always expose flags via the discovery endpoint for the Vercel Toolbar.

> **Git workflow:** Always work on `devel` branch (never directly on `main` unless explicitly asked). Create feature branches off `devel` using `feature/` prefix (e.g. `feature/ui-redesign`, `feature/contrast-fixes`). Merge feature → devel. User promotes devel → main for production. When using parallel agents, create a shared topic branch they can all work from.

> **Commits:** Write brief, human-sounding commit messages that summarise the code change. Focus on *what* changed and *why*. Don't mention testing, verification, or non-code activities in commit messages.

> **Testing:** Always visually verify new features and layout changes using the preview tools (screenshot, snapshot, eval). Don't re-test things that haven't changed.

Personal portfolio for Lukáš Petráček (anarchangel). Next.js 16, TypeScript, Tailwind CSS v4, App Router. Currently a single-page site — planned migration to multi-page (`/`, `/about`, `/projects`, `/blog`). TUI/terminal aesthetic and 7 runtime color themes (5 dark + 2 light).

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
siteConfig.experience[]       — { name, logo, role, period?, stack[], description,
                                   descriptionKey?, url?, main? }
```

`animationConfig` (also in `config/content.ts`) centralises every timing value site-wide:
- `animationConfig.boot.*` — all boot screen phase durations
- `animationConfig.commandTyping.charMs` — ms per character for section command typing

`commentPrefix` (also `config/content.ts`) — the `//` prefix used before comment-style lines in the TUI aesthetic.

**Main site (`/`):** texts and the project list live in `config/site.ts`, components in `components/site/`,
styles in `app/(site)/`. The old terminal site (`app/(terminal)/`, served at `/terminal`) is an archive: it reads
the same data (projects, about, experience) but gets no work of its own, so it must never hold the main site back.
`/about` and `/projects` redirect to the sections of the home page. The CV is the page `/cv`; after changing its
content run `node scripts/cv.mjs` against a running server to regenerate both PDFs in `public/media/`.
The share images (`app/(site)/opengraph-image.png`, `public/share/<slug>.png` per project) are drawn from the home page
the same way: `node scripts/og.mjs`.
Links to a project go through `components/site/ProjectLink.tsx`, which flies from the element marked `data-tile`
to the icon marked `data-dive-target` (`dive.ts`, native View Transitions; without support or with reduced motion it is a plain link).
Project pages go from a short lead and a demo down to `Deep`, the nerdy spec sheet at the bottom.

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

Seven themes (5 dark + 2 light) defined in `lib/themes.ts`. CSS custom properties set via `data-theme` on `<html>`.

**Required variables:** `--bg` `--surface` `--primary` `--secondary` `--accent` `--border` `--muted` `--text-body` `--crt-enabled`

- **Registry (single source of truth):** `lib/themes.ts` — `ThemeDefinition` with `colors`, `crtEnabled`, `preview`
- **CSS generation:** `generateThemeCSS()` in `app/layout.tsx` — generates `[data-theme]` blocks from `lib/themes.ts` and injects as `<style>` tag. **No theme colour blocks in `globals.css`.**
- **State:** `components/ThemeProvider.tsx` — reads/writes localStorage
- **Contrast:** All `muted/bg` ratios ≥ 4.2:1 (WCAG AA). Audit comment in `lib/themes.ts`.

Never use Tailwind colour utilities (`text-green-500`) for themed colours. Always use `text-[var(--primary)]` etc. Never use hardcoded colours for error/success states — use theme variables.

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

## Vercel platform features

| Feature | Package | Status | Notes |
|---|---|---|---|
| Analytics (page views) | `@vercel/analytics` | ✅ Live | `<Analytics />` in layout |
| Speed Insights (Web Vitals) | `@vercel/speed-insights` | ⬜ Planned | Add `<SpeedInsights />` in layout |
| Feature Flags | `flags` + `@flags-sdk/vercel` | ✅ Live | Boolean + string flags; discovery at `/.well-known/vercel/flags` |
| Toolbar | `@vercel/toolbar` | ⬜ Planned | Flag overrides in preview deployments |
| Edge Config | `@vercel/edge-config` | ⬜ Planned | Dynamic site config without redeploying |
| Geo headers | built-in | ⬜ Planned | `X-Vercel-IP-Country` for auto-locale detection |
| Security headers | `next.config.ts` headers | ⬜ Planned | CSP, X-Frame-Options, HSTS |

**Flag types:** The `flags` SDK supports `flag<boolean>()`, `flag<string>()`, `flag<number>()`. Use string flags for things like default theme, default locale. All controllable from the Vercel dashboard without redeploying.

## Environment

`.env.local` (gitignored):
```
NEXT_PUBLIC_FORMSPREE_ID=xeeppoqk
FLAGS_SECRET=<random base64url — mirror in Vercel project settings>
```

Use `NEXT_PUBLIC_` prefix for any client-side env var. Mirror in Vercel project settings for production.

## Deployment

Vercel. Two auto-deploy branches:
- **`devel`** → preview deployment (auto-deploys on push)
- **`main`** → production deployment (auto-deploys on push)

Workflow: push to `devel` → verify on preview URL → user merges `devel` → `main` for production.
