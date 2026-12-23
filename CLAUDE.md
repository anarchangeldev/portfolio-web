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

Personal portfolio for Lukáš Petráček (anarchangel). Next.js 16, TypeScript, App Router, plain CSS.
Two root layouts: the site (`app/(site)/`) and the terminal (`app/(terminal)/`, served at `/terminal`).

## Commands

```bash
npm run dev      # dev server at localhost:3000
npm run build    # production build (requires Node 20+)
npm run lint     # ESLint
```

Node.js 20+ required.

## Content & config

All user-facing data lives in **`config/content.ts`**. Do not hardcode content inside components.

`siteConfig` there holds name, socials, skills and jobs (`main: true` marks the current one; `descriptionKey` points to
`lib/translations.ts`). Skills have no percentages on purpose: Lukáš finds them meaningless.

**Main site (`/`):** texts and the project list live in `config/site.ts`, components in `components/site/`,
styles in `app/(site)/`. `/about` and `/projects` redirect to the sections of the home page. The CV is the page `/cv`; after changing its
content run `node scripts/cv.mjs` against a running server to regenerate both PDFs in `public/media/`.
The share images (`app/(site)/opengraph-image.png`, `public/share/<slug>.png` per project) are drawn from the home page
the same way: `node scripts/og.mjs`.
Links to a project go through `components/site/ProjectLink.tsx`, which flies from the element marked `data-tile`
to the icon marked `data-dive-target` (`dive.ts`, native View Transitions; without support or with reduced motion it is a plain link).
Project pages go from a short lead and a demo down to `Deep`, the nerdy spec sheet at the bottom.

**Terminal (`/terminal`):** a real little shell in `components/terminal/`. `shell.ts` is pure logic (parsing with pipes and `&&`,
commands, completion; `execute(text, state)` returns lines plus an effect), `files.ts` builds the file system from the same
texts as the site, `puzzles.ts` holds the three locks of the vault (answers only as hashes), `Terminal.tsx` is the screen.
A new command is one entry in `commands`; `isHidden` keeps it out of `help`. Changing puzzle data means recomputing its hash.
Colour themes are in `lib/themes.ts`, injected as `--t-*`; `gold` is the reward for opening the vault.
The share image of the terminal comes from `node scripts/og.mjs` too.

## Localization

English and Czech, client-side only. Site and terminal texts are `{ cs, en }` pairs (`Text` in `config/site.ts`) read with
`useText()`; only job descriptions live in `lib/translations.ts`. `LocaleProvider` picks localStorage, then the CZ cookie
from `proxy.ts`, then the browser language.

## Feature flags

Defined in `lib/flags.ts` using `flags/next` + `@flags-sdk/vercel`. Discovery endpoint: `app/api/vercel-flags/route.ts`, rewritten via `next.config.ts`.

**Critical:** Never add a `decide()` function alongside `adapter: vercelAdapter()` — `decide` takes precedence and will bypass the adapter entirely, hardwiring the flag value.

No flag affects a page any more: they all belonged to the old terminal, removed in December 2026. The definitions stay
in `lib/flags.ts` for the dashboard until Lukáš decides.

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
