@AGENTS.md

# Portfolio — Claude Code context

Personal portfolio for Lukáš Petráček (anarchangel). Next.js 16, TypeScript, Tailwind CSS v4, App Router. Single-page site with TUI/terminal aesthetic and 5 runtime color themes.

## Commands

```bash
npm run dev      # dev server at localhost:3000
npm run build    # production build (requires Node 20+)
npm run lint     # ESLint
```

Node.js 20+ required. If `npm run dev` errors with an unsupported engine message, the user needs to upgrade Node.

## Content

All user-facing text and data is in **`config/content.ts`**. Do not hardcode content inside components.

```
siteConfig.name / nickname / location / title / bio
siteConfig.socials.github / linkedin
siteConfig.languages[]      — { name, level }
siteConfig.skills[]         — { category, items: [{ name, percent? }] }
siteConfig.projects[]       — { name, description, tags, repoUrl?, liveUrl? }
```

## Localization

Two languages: English (`en`) and Czech (`cs`). Client-side only — no URL changes, no SSR routing.

**All UI strings:** `lib/translations.ts` — `Translations` type + `en` and `cs` objects + `translations` record.
**Locale type/list:** `lib/locales.ts`
**Context/state:** `components/LocaleProvider.tsx` — reads/writes `localStorage('locale')`, sets `document.documentElement.lang`, exports `useLocale()` hook.
**Switcher:** `components/LocaleSwitcher.tsx` — two inline buttons `[EN]` `[CS]` in the Navbar.

Consuming a translation in a component:
```tsx
'use client';
import { useLocale } from './LocaleProvider';
const { t, locale } = useLocale();
// use t.nav.about, t.site.bio, t.contact.submit etc.
```

**What is translated:** nav labels, bio, job title, about-section labels, scroll hint, form labels/placeholders/messages, projects empty state.
**What stays in English (TUI aesthetic):** terminal commands (`$ whoami`, `$ ls -la skills/`), file names (`about.txt`, `skills/`), social link labels (`github↗`), `> Exit code: 0`.

To add a string: add it to `Translations` type in `lib/translations.ts`, then add EN + CS values to both locale objects.

## Themes

Five themes defined as CSS custom properties. Theme is set via `data-theme` attribute on `<html>`.

**CSS variables (all themes must define these):**
`--bg` `--surface` `--primary` `--secondary` `--accent` `--border` `--muted` `--text-body`

**Theme registry:** `lib/themes.ts` — add `{ id, label, preview }` entries here.
**CSS variables:** `app/globals.css` — add `[data-theme="id"] { ... }` blocks here.
**Context/state:** `components/ThemeProvider.tsx` — reads/writes localStorage, sets the html attribute.

Do not use Tailwind color utilities like `text-green-500` for themed colors. Use `text-[var(--primary)]` or equivalent CSS variable references.

## Component conventions

- `'use client'` only on components that use hooks or browser APIs: `Hero`, `Skills`, `Contact`, `Navbar`, `ThemeProvider`, `ThemeSwitcher`
- Server components (no directive needed): `About`, `Projects`, `TerminalChrome`
- Fonts: always `font-mono` — the whole site uses JetBrains Mono
- Icons: none — use Unicode characters (↗ ▾ ✓ ▌ ≡ ✕ etc.)
- Border radius: none — sharp corners are intentional (TUI aesthetic)

## Projects section

`<Projects />` is only rendered when `process.env.NODE_ENV !== 'production'` (checked in `app/page.tsx`). Locally it shows; on Vercel production it is omitted from the build. Populate `siteConfig.projects` in `config/content.ts` to add project cards.

## Environment

`.env.local` (gitignored):
```
NEXT_PUBLIC_FORMSPREE_ID=xeeppoqk
```

When adding new env vars, use `NEXT_PUBLIC_` prefix for anything accessed client-side. Add to `.env.local` locally and to Vercel project settings for production.

## Deployment

Vercel. Auto-deploys from `main` branch. Add `NEXT_PUBLIC_FORMSPREE_ID` in Vercel → Project Settings → Environment Variables before the first deploy.
