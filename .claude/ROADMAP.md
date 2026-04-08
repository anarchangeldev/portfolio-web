# Portfolio Roadmap

> Single source of truth for all planned and completed work.
> Claude: read this at the start of any session involving new features or structural changes. Update checkboxes as work is completed and add new items when they arise.

---

## Architecture: Multi-page with terminal filesystem metaphor

```
/               ← landing: full single-page (Hero, About, Skills, Experience, Contact)
/about          ← deep-dive: whoami, skills, experience, CV download
/projects       ← "now" status, GitHub contribution graph, project cards
/blog           ← future: MDX posts (not built yet)
```

Home page stays rich — it's the portfolio overview. Subpages are deep-dives.
Boot screen stays session-gated (plays once per browser session, not per page).

---

## Bug fixes / polish ✅

- [x] **Language spacing in About** — Language names now use `w-16` (matching InfoRow) and `text-[var(--muted)]` for consistency.
- [x] **Nord theme contrast** — Muted #4c566a (1.69:1) → #969fb3 (4.70:1). Accent #5e81ac → #82a3c6 (4.76:1).
- [x] **WCAG contrast audit across all themes** — All `muted/bg` ratios now ≥4.2:1. Full results in `lib/themes.ts`.
- [x] **Mobile menu close on scroll** — Closes after 100px scroll delta.
- [x] **Hardcoded `text-red-400` in Contact.tsx** — Replaced with `text-[var(--accent)]`.

---

## Phase 0 — Invisible / infrastructure ✅

- [x] `prefers-reduced-motion` — kills CRT, carousel, and typing animations
- [x] Per-theme `--crt-enabled` variable — Paper/Solarized ship with CRT off
- [x] OpenGraph image (`app/opengraph-image.tsx`) sourcing from config
- [x] Sitemap (`app/sitemap.ts`)
- [x] Structured data — JSON-LD Person schema

---

## Phase 1 — Light themes + font switcher ✅

- [x] Paper + Solarized themes with `crtEnabled: false`
- [x] CSS single source of truth — `generateThemeCSS()` in layout, no colours in globals.css
- [x] Font switcher (JetBrains Mono, Fira Code, Comic Sans) with `--font-mono` override

---

## Phase 2 — Quick wins (do before big UI work)

### Speed Insights
- [ ] `npm install @vercel/speed-insights`
- [ ] Add `<SpeedInsights />` to `app/layout.tsx` next to `<Analytics />`

### Security headers
- [ ] Add `headers()` to `next.config.ts`:
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: origin-when-cross-origin`
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`

### robots.txt
- [ ] Add `app/robots.ts` — allow all crawlers, reference sitemap URL

### Canonical URLs
- [ ] Add `alternates.canonical` to metadata in each page's `export const metadata`

### Skew Protection
- [ ] 🧑 **User action:** Enable in Vercel Dashboard → Project Settings → Deployment Protection → Skew Protection. No code needed.

### Preview PR comments
- [ ] 🧑 **User action:** Enable in Vercel Dashboard → Project Settings → Git → "Comment on Pull Requests". Every PR gets auto-preview link.

### String flags (default-theme, default-locale)
- [ ] Add `defaultThemeFlag` as `flag<string>()` in `lib/flags.ts` with all theme IDs as options
- [ ] Add `defaultLocaleFlag` as `flag<string>()` with `'en'`/`'cs'` options
- [ ] Flash-prevention script reads flag value (via server component prop or cookie) as fallback when no localStorage exists
- [ ] 🧑 **User action:** Create the flags in Vercel Dashboard → Flags tab, or they auto-appear via the discovery endpoint

### Vercel Toolbar (for preview flag overrides)
- [ ] `npm install @vercel/toolbar`
- [ ] Add toolbar component to layout (preview only, gated by `VERCEL_ENV`)

### Error boundary
- [ ] Create `components/ErrorBoundary.tsx` — terminal-style `Segmentation fault (core dumped)` with link back to `~/`
- [ ] Add `app/error.tsx` (Next.js error boundary) using the component

---

## Phase 3 — Multi-page + Navbar redesign

*Merged from old Phase 2 + 3. Pages and navbar are tightly coupled — build together.*

### Animated logo
- [ ] **"Decode" effect** — on page load, logo shows scrambled characters that resolve left-to-right into `~/anarchangel` (~400ms). Fixed-width container (same character count throughout → no layout shift in `font-mono`). Cursor `▌` blinks at the end after resolve.
- [ ] Logo always `~/anarchangel` — no path morphing (avoids layout shift). Active page communicated by tab highlight.

### Navbar redesign
Desktop layout:
```
~/anarchangel    about  projects  blog  |  github↗  linkedin↗  |  ◉theme  Aa▾  EN|CS
```
- Active page: `text-[var(--primary)]` + subtle `border-bottom`
- Inactive: `text-[var(--muted)]`
- On `/`: "about", "skills", "experience", "contact" scroll to hash sections
- On other pages: navigate via `next/link`
- [ ] Smart nav links — context-aware: hash-scroll on `/`, page navigation elsewhere
- [ ] `usePathname()` from `next/navigation` for active detection
- [ ] `lib/translations.ts` — add `nav.home`, `nav.projects`, `nav.blog` keys (EN/CS)

Mobile:
- [ ] Keep slide-down dropdown (not full-screen overlay — overkill for 4 links)
- [ ] Update links to page navigation with `$ cd ~/about` prefix styling
- [ ] Include socials, theme/font/locale switchers in dropdown

### New pages
- [ ] **`app/about/page.tsx`** — async server component. Flags: `show-whoami`, `show-skills`, `show-experience`. Renders About, Skills, Experience. Own `metadata` export.
- [ ] **`app/projects/page.tsx`** — async server component. Flags: `show-projects`, (future: `show-now`, `show-github-graph`). Own `metadata` export.
- [ ] **Home page stays rich** — Hero + About + Skills + Experience + Contact. All existing sections remain. No `DirectoryNav` stripping.
- [ ] Update `app/sitemap.ts` to include new routes dynamically

### 404 page
- [ ] `app/not-found.tsx` — terminal-style:
  ```
  $ cd /nonexistent
  bash: cd: /nonexistent: No such file or directory
  > Exit code: 1
  [← back to ~/]
  ```

### Loading states
- [ ] `app/loading.tsx` and/or `app/about/loading.tsx` — terminal cursor blinking: `Loading... ▌`

---

## Phase 4 — New content sections

### CV / Resume download (`show-cv-download` flag, default: true)
- [ ] Add `siteConfig.cvUrl: string` to `config/content.ts` (path to PDF in `/public`)
- [ ] Only visible if the url for CV is filled
- [ ] `[ download resume.pdf ]` button in `Hero.tsx` (same style as social links)
- [ ] Also render at top of `/about`
- [ ] Consider: CV URL as a **string flag** so user can swap the PDF from Vercel Dashboard without redeploying

### "Now" status (`show-now` flag, default: true)
- [ ] Add `siteConfig.now: { text: string; updatedAt: string }` to `config/content.ts`
- [ ] New `components/NowStatus.tsx` — command: `$ cat status.txt`
- [ ] Consider: "now" text via **Vercel Edge Config** so user can update status without redeploying (free tier: 1 store, 8KB)

### GitHub contribution graph (`show-github-graph` flag, default: true)
- [ ] Server component `components/GitHubGraph.tsx` with `export const revalidate = 86400`
- [ ] Fetch GitHub GraphQL contributions API using `GITHUB_TOKEN` env var
- [ ] Map levels 0–4 → `░▒▓█` shade blocks, render as weekly heatmap in `TerminalChrome`
- [ ] 🧑 **User action:** Create a GitHub personal access token with `read:user` scope, add as `GITHUB_TOKEN` in `.env.local` + Vercel env vars

### Testimonials (`show-testimonials` flag, default: false)
- [ ] `siteConfig.testimonials[]` in `config/content.ts`
- [ ] `components/Testimonials.tsx` — command: `$ tail -n 3 references.log`
- [ ] Translated empty state in `lib/translations.ts`

---

## Phase 5 — Auto-detection (locale + theme)

### Auto-locale (priority — do after UI changes)
- [ ] **Server-side: `X-Vercel-IP-Country`** — middleware reads `request.geo?.country`. If `CZ` and no `locale` cookie → set `locale-hint=cs` cookie. `LocaleProvider` reads cookie on first render. Better than client-side: instant, no hydration flash, detects Czech *residents* not just Czech *speakers*.
- [ ] Fallback: client-side `navigator.language.startsWith('cs')` for non-Vercel environments (localhost)
- [ ] Only fires when user hasn't manually chosen (no `localStorage('locale')`)

### Auto-theme from OS preference (low priority)
- [ ] `prefers-color-scheme` detection in `ThemeProvider` + flash-prevention `<script>`: if no `localStorage('theme')` and OS is light → Paper, else Matrix
- [ ] Optional: `matchMedia` listener for real-time OS theme changes (only if no manual choice)
- [ ] Optional: new "Terminal Light" theme if Paper/Solarized don't feel right as auto-pick

---

## Phase 6 — UX polish & micro-interactions

- [ ] **Keyboard shortcuts** — `t` theme picker, `f` font picker, `?` help overlay. Power-user TUI aesthetic.
- [ ] **Page transitions** — brief CRT blink or `$ cd /about` typing when navigating between pages
- [ ] **Favicon** — terminal cursor `▌` in `--primary` colour. `app/icon.tsx` (dynamic) or static SVG
- [ ] **Print stylesheet** — `@media print` hiding CRT, nav, scrollbar. Clean single-column for resume printing.
- [ ] **Easter egg** — typing `sudo` triggers `Permission denied. Nice try.`
- [ ] **Bundle analysis** — `npm install --save-dev @next/bundle-analyzer`, run occasionally to keep bundle lean

---

## Phase 7 — Blog (future, low priority)
*Build only when content exists.*

- [ ] MDX setup (`@next/mdx` or `contentlayer`)
- [ ] `app/blog/page.tsx` — post listing (`$ ls posts/`)
- [ ] `app/blog/[slug]/page.tsx` — individual post view
- [ ] Add to Navbar tabs and `sitemap.ts`
- [ ] RSS feed (`app/feed.xml/route.ts`) — auto-discoverable via `<link>` in `<head>`

---

## Feature flags inventory

| Flag key | Type | Default | Controls | Status |
|---|---|---|---|---|
| `show-whoami` | boolean | `true` | About section | ✅ Live |
| `show-skills` | boolean | `true` | Skills section | ✅ Live |
| `show-experience` | boolean | `true` | Experience section | ✅ Live |
| `show-projects` | boolean | `false` | Projects section | ✅ Live |
| `show-contact` | boolean | `true` | Contact section | ✅ Live |
| `default-theme` | string | `'matrix'` | Default theme for new visitors | ⬜ Phase 2 |
| `default-locale` | string | `'en'` | Default locale for new visitors | ⬜ Phase 2 |
| `show-cv-download` | boolean | `true` | CV button in Hero + /about | ⬜ Phase 4 |
| `show-now` | boolean | `true` | "Now" status block | ⬜ Phase 4 |
| `show-github-graph` | boolean | `true` | GitHub contribution graph | ⬜ Phase 4 |
| `show-testimonials` | boolean | `false` | Testimonials section | ⬜ Phase 4 |

---

## Vercel platform features

| Feature | Status | Notes |
|---|---|---|
| Analytics (page views) | ✅ Live | `<Analytics />` in layout |
| Speed Insights (Web Vitals) | ⬜ Phase 2 | `<SpeedInsights />` in layout |
| Feature Flags (boolean) | ✅ Live | 5 section visibility flags |
| Feature Flags (string) | ⬜ Phase 2 | default-theme, default-locale |
| Toolbar (flag overrides) | ⬜ Phase 2 | Preview deployment flag toggling |
| Edge Config | ⬜ Phase 4 | Dynamic "now" status without redeploying |
| Geo headers (`X-Vercel-IP-Country`) | ⬜ Phase 5 | Auto-Czech locale detection |
| Security headers | ⬜ Phase 2 | CSP, HSTS, X-Frame-Options |
| Skew Protection | ⬜ Phase 2 | 🧑 Enable in dashboard |
| Preview PR comments | ⬜ Phase 2 | 🧑 Enable in dashboard |

---

## Completed

- [x] 5 dark themes (Matrix, Claude, Dracula, Nord, Phosphor) + 2 light (Paper, Solarized)
- [x] Theme CSS generated from `lib/themes.ts` — single source of truth
- [x] WCAG contrast audit — all `muted/bg` ≥ 4.2:1
- [x] Font switcher (JetBrains Mono, Fira Code, Comic Sans) with localStorage
- [x] EN / CS localization (client-side)
- [x] Vercel Feature Flags SDK (`flags` v4 + `@flags-sdk/vercel`)
- [x] Section flags: whoami, skills, experience, projects, contact
- [x] Vercel Analytics
- [x] CRT boot screen (session-gated)
- [x] `prefers-reduced-motion` — skips boot + kills CRT/carousel/typing
- [x] OpenGraph image sourcing from config
- [x] Sitemap + JSON-LD Person schema
- [x] TUI aesthetic — TerminalChrome, ASCII icons, command-typing animations
- [x] Experience carousel (desktop 3-slot, mobile single-slot)
- [x] Contact form via Formspree
- [x] ASCII scrollbar (desktop)
- [x] `/.well-known/vercel/flags` discovery endpoint
- [x] Mobile menu auto-close on scroll
- [x] Bug fixes: language spacing, hardcoded error colour
