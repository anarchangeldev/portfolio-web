# Portfolio Roadmap

> Single source of truth for all planned and completed work.
> Claude: read this at the start of any session involving new features or structural changes. Update checkboxes as work is completed and add new items when they arise.

---

## December 2026: new site and a real terminal ✅

The site moved to `/`, and `/terminal` became an interactive shell (see `CLAUDE.md`). Everything below about the
multi-page terminal, its boot screen, sections and flags is history.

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
- [x] **Geo/country locale detection** — `proxy.ts` sets `locale-hint=cs` cookie for CZ visitors; `LocaleProvider` reads it on mount. Fallback: `navigator.language`. Priority: localStorage > cookie > browser lang > flag default.
- [x] **Git graph month labels broken** — Month labels used `position: absolute` inside 10px flex cells, causing overlap and broken horizontal scroll. Fixed by computing month groups (label + week count) and rendering proportional-width cells.
- [x] **Git graph date parsing** — Replaced `new Date(date)` with manual `YYYY-MM-DD` split to avoid UTC→local timezone shift at month boundaries.
- [x] **Git graph last column misaligned** — Flex cells had no `flex-shrink-0`, so empty/partial cells shrank differently than filled ones under width pressure. Replaced flex layout with `inline-block` + `whitespace-nowrap` inside a `width: max-content` wrapper so cells keep their exact 10px width regardless of container width. Month-group logic now counts every week (not just those with `contributionDays[0]`) so the header row and grid rows always match. Month labels on groups narrower than 20px (1-week orphan months at the calendar edges) are hidden to avoid clipped text.
- [x] **Mobile navbar overflows in Chrome DevTools simulation** — Chrome reserved inline scrollbar space when a custom `width: 4px` scrollbar was defined for mobile. Removed the mobile scrollbar override; all viewports now hide the native scrollbar (`scrollbar-width: none`). Chrome simulation now matches real mobile (overlay scrollbar, no viewport width consumed).
- [x] **Contact link from non-home pages doesn't scroll** — `HashScroller` client component fires on every route change, reads `window.location.hash`, and smoothly scrolls to the matching element after a 100ms settle delay.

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

## Phase 2 — Quick wins ✅

- [x] Speed Insights (`<SpeedInsights />` in layout)
- [x] Security headers (X-Frame-Options, HSTS, etc. in `next.config.ts`)
- [x] `app/robots.ts` — allow all crawlers, reference sitemap
- [x] Canonical URLs (`alternates.canonical` in metadata)
- [x] String flags (`default-theme`, `default-locale`) in `lib/flags.ts` + created in Vercel CLI
- [x] Vercel Toolbar (`@vercel/toolbar/next`, gated by `VERCEL_ENV`)
- [x] Error boundary (`app/error.tsx`) — terminal-style `Segmentation fault`
- [x] 404 page (`app/not-found.tsx`) — `bash: cd: /nonexistent: No such file or directory`
- [ ] 🧑 **User action:** Enable Skew Protection in Vercel Dashboard → Project Settings → Deployment Protection
- [ ] 🧑 **User action:** Enable Preview PR comments in Vercel Dashboard → Project Settings → Git

---

## Phase 3 — Multi-page + Navbar redesign

*Merged from old Phase 2 + 3. Pages and navbar are tightly coupled — build together.*

### Animated logo ✅
- [x] **"Decode" effect** — scrambled characters resolve left-to-right into `~/anarchangel` (~400ms). Fixed-width `ch` container prevents layout shift. Cursor `▌` blinks after resolve. Session-gated via `sessionStorage`.
- [x] Logo always `~/anarchangel` — no path morphing. Active page communicated by `■` prefix on nav tabs.

### Navbar redesign
Desktop layout:
```
~/anarchangel    about  projects  blog  |  github↗  linkedin↗  |  ◉theme  Aa▾  EN|CS
```
- Active page: `text-[var(--primary)]` + subtle `border-bottom`
- Inactive: `text-[var(--muted)]`
- On `/`: "about", "skills", "experience", "contact" scroll to hash sections
- On other pages: navigate via `next/link`
- [x] Smart nav links — context-aware: hash-scroll on `/`, page navigation elsewhere
- [x] `usePathname()` from `next/navigation` for active detection with `■` prefix
- [x] `lib/translations.ts` — added `nav.home`, `nav.projects` keys (EN/CS)

Mobile:
- [x] Slide-down dropdown with `$ cd ~/about` prefix styling
- [x] Socials, theme/font/locale switchers in header bar
- [x] Auto-close on route change + scroll

### New pages ✅
- [x] **`app/about/page.tsx`** — async server component. Flags: `show-whoami`, `show-skills`, `show-experience`. Own `metadata` export.
- [x] **`app/projects/page.tsx`** — async server component. Flag: `show-projects`. "Coming soon" fallback when flag is off. Own `metadata` export.
- [x] **Home page stays rich** — Hero + About + Skills + Experience + Contact. All existing sections remain.
- [x] `app/sitemap.ts` already includes `/about` and `/projects` routes

### 404 page ✅
- [x] `app/not-found.tsx` — terminal-style `bash: cd: /nonexistent`

### Loading states ✅
- [x] `app/loading.tsx`, `app/about/loading.tsx`, `app/projects/loading.tsx` — terminal cursor blinking with route-specific text

---

## Phase 4 — New content sections ✅

### CV / Resume download ✅
- [x] `siteConfig.cvUrl` in `config/content.ts` — shows `[ download resume.pdf ]` in Hero when set
- [x] `show-cv-download` flag in `lib/flags.ts`
- [ ] 🧑 **User action:** Add a PDF to `/public` and set `cvUrl` in `config/content.ts`

### "Now" status ✅
- [x] `siteConfig.now: { text, updatedAt }` in `config/content.ts`
- [x] `components/NowStatus.tsx` — `$ cat status.txt` with status and update date
- [x] `show-now` flag in `lib/flags.ts`, wired into `/projects` page

### GitHub contribution graph ✅
- [x] `components/GitHubGraph.tsx` — server component, `revalidate = 86400`
- [x] GitHub GraphQL API with ASCII `·░▒▓█` heatmap in TerminalChrome
- [x] `show-github-graph` flag in `lib/flags.ts`, wired into `/projects` page
- [x] Graceful fallback when `GITHUB_TOKEN` is not set
- [ ] 🧑 **User action:** Create a GitHub personal access token with `read:user` scope, add as `GITHUB_TOKEN` in `.env.local` + Vercel env vars

### Testimonials ✅
- [x] `siteConfig.testimonials[]` with `Testimonial` type in `config/content.ts`
- [x] `components/Testimonials.tsx` — `$ tail -n N references.log`, translated quotes support
- [x] `show-testimonials` flag (default: false), wired into `/about` page
- [ ] 🧑 **User action:** Add testimonial entries to `config/content.ts` when available

---

## Phase 5 — Auto-detection (locale + theme)

### Auto-locale ✅
- [x] **Server-side: `X-Vercel-IP-Country`** — `proxy.ts` reads `x-vercel-ip-country` header. If `CZ` and no existing locale cookie → sets `locale-hint=cs` response cookie.
- [x] **`LocaleProvider` reads cookie** — on mount, checks `locale-hint` cookie as fallback when no `localStorage('locale')` exists.
- [x] **`navigator.language` fallback** — for localhost / non-Vercel environments.
- [x] Only fires when user hasn't manually chosen. Priority: localStorage > cookie > browser lang > flag default.

### Auto-theme from OS preference (low priority)
- [ ] `prefers-color-scheme` detection in `ThemeProvider` + flash-prevention `<script>`: if no `localStorage('theme')` and OS is light → Paper, else Matrix
- [ ] Optional: `matchMedia` listener for real-time OS theme changes (only if no manual choice)
- [ ] Optional: new "Terminal Light" theme if Paper/Solarized don't feel right as auto-pick

---

## Phase 6 — UX polish & micro-interactions

- [ ] **Navbar tablet redesign** — Compact theme/font/locale switchers so desktop nav fits at `md` (768px) instead of `lg` (1024px). Consider: combined dropdown, icon-only mode, or settings popover.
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
| `default-theme` | string | `'matrix'` | Default theme for new visitors | ✅ Live |
| `default-locale` | string | `'en'` | Default locale for new visitors | ✅ Live |
| `show-cv-download` | boolean | `true` | CV button in Hero + /about | ✅ Live |
| `show-now` | boolean | `true` | "Now" status block | ✅ Live |
| `show-github-graph` | boolean | `true` | GitHub contribution graph | ✅ Live |
| `show-testimonials` | boolean | `false` | Testimonials section | ✅ Live |

---

## Vercel platform features

| Feature | Status | Notes |
|---|---|---|
| Analytics (page views) | ✅ Live | `<Analytics />` in layout |
| Speed Insights (Web Vitals) | ✅ Live | `<SpeedInsights />` in layout |
| Feature Flags (boolean) | ✅ Live | 5 section visibility flags |
| Feature Flags (string) | ✅ Live | default-theme, default-locale |
| Toolbar (flag overrides) | ✅ Live | Preview deployment flag toggling |
| Edge Config | ⬜ Phase 4 | Dynamic "now" status without redeploying |
| Geo headers (`X-Vercel-IP-Country`) | ⬜ Phase 5 | Auto-Czech locale detection |
| Security headers | ✅ Live | HSTS, X-Frame-Options, etc. in `next.config.ts` |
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
- [x] Mobile menu auto-close on scroll + route change
- [x] Bug fixes: language spacing, hardcoded error colour
- [x] Fixed React `<script>` warning — migrated to `next/script` with `beforeInteractive`
- [x] Full ESLint cleanup — zero errors
