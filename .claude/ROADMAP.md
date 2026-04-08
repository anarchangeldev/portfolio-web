# Portfolio Roadmap

> Single source of truth for all planned and completed work.
> Claude: read this at the start of any session involving new features or structural changes. Update checkboxes as work is completed and add new items when they arise.

---

## Architecture: Multi-page with terminal filesystem metaphor

```
/               ← landing: Hero (+ CV download) + DirectoryNav cards + Contact
/about          ← whoami, skills, experience, CV download
/projects       ← "now" status, GitHub contribution graph, project cards
/blog           ← future: MDX posts (not built yet)
```

Contact lives at the bottom of **every** page.
Boot screen stays session-gated (plays once per browser session, not per page).

---

## Bug fixes / polish (do first)

- [x] **Language spacing in About** — Language names now use `w-16` (matching InfoRow) and `text-[var(--muted)]` for consistency. `english :: native` no longer collides.
- [x] **Nord theme contrast** — Muted bumped from #4c566a (1.69:1) to #969fb3 (4.70:1). Accent from #5e81ac (3.10:1) to #82a3c6 (4.76:1). Nav items and labels now clearly readable.
- [x] **WCAG contrast audit across all themes** — All `muted/bg` ratios now ≥4.2:1 (previously as low as 1.69:1). Paper and Solarized `secondary` and `primary` also fixed. Full results in `lib/themes.ts` comment.
- [x] **Mobile menu close on scroll** — Scroll listener tracks `startY` when menu opens; closes after 100px delta. Cleaned up on close/unmount.
- [x] **Hardcoded `text-red-400` in Contact.tsx** — Replaced with `text-[var(--accent)]` so error messages respect the active theme.

---

## Phase 0 — Invisible / infrastructure
*No visible layout changes. Do first.*

- [x] **`prefers-reduced-motion`** — `@media (prefers-reduced-motion: reduce)` in `globals.css` cutting CRT flicker, carousel and command-typing delays. Check in `BootScreen.tsx` to skip animation when media query matches.
- [x] **Per-theme effect variables** — add `--crt-enabled: 1` (dark themes) / `--crt-enabled: 0` (light themes) to each `[data-theme]` block. `.crt-overlay` and `.crt-flicker-layer` read `opacity: var(--crt-enabled, 1)`. Lets each theme declaratively opt out of CRT effects; Paper and Solarized ship with it off.
- [x] **OpenGraph image** — `app/opengraph-image.tsx` using `next/og` (Edge runtime). Themed card: name, role, tagline. `metadataBase` added to `app/layout.tsx`.
- [x] **Sitemap** — `app/sitemap.ts` exporting `/`, `/about`, `/projects`.
- [x] **Structured data** — JSON-LD `Person` schema in `app/layout.tsx`.

---

## Phase 1 — Light themes + font switcher

Theme CSS is generated from `lib/themes.ts` by `generateThemeCSS()` in `app/layout.tsx` and injected as a `<style>` tag — **`globals.css` no longer contains any theme colour blocks**. ThemeSwitcher picks up new themes from the array automatically.

- [x] **Paper** theme (`id: 'paper'`, `crtEnabled: false`)
- [x] **Solarized** theme (`id: 'solarized'`, `crtEnabled: false`)
- [x] Update `ThemeName` type in `lib/themes.ts` to include `'paper' | 'solarized'`.
- [x] Add preview swatches: Paper `#2d6a4f`, Solarized `#268bd2`.
- [x] **CSS single source of truth** — `ThemeDefinition` now includes a `colors: ThemeColors` object and `crtEnabled: boolean`. `generateThemeCSS()` in `layout.tsx` maps the array to `[data-theme="id"] { ... }` blocks. Theme colour blocks removed from `globals.css`.
- [x] **Font switcher** — `lib/fonts.ts` (registry), `components/FontProvider.tsx` (context + localStorage), `components/FontSwitcher.tsx` (`Aa▾` dropdown). Fonts: JetBrains Mono (default), Fira Code, Comic Sans. `Fira_Code` loaded via `next/font/google` with `variable: '--font-firacode'`. Flash prevention: inline script in `<head>` restores `data-font` before first paint.
  - Fix: Tailwind v4 `font-mono` uses `font-family: var(--font-mono)` internally. Override `--font-mono: var(--font-family)` unlayered in `:root`/`[data-font]` blocks (beats `@layer theme`). No `.font-mono` class override needed.

---

## Phase 2 — Navbar redesign

Replace hash-scroll navigation with page routing. New design:

**Desktop:**
- Logo morphs to show current path: `~/anarchangel` → `~/anarchangel/projects`
- Tab-style page links right of logo: `[ ~/ ]  [ about ]  [■ projects ]  [ blog ]`
  - Active tab: filled square prefix + `var(--primary)` border
  - Inactive: plain brackets + `var(--muted)` text
- Right side unchanged: `[github↗] [linkedin↗] | ThemeSwitcher | LocaleSwitcher`

**Mobile:**
- Logo stays as `~/anarchangel` (no path suffix)
- Hamburger (≡ / ✕) opens a full-screen overlay styled as a terminal session:
  ```
  ┌ navigation ──────────────────────────────────────────┐
  │  $ cd ~/                   [ home       ]            │
  │  $ cd ~/about              [ about      ]            │
  │  $ cd ~/projects           [■ projects  ]  ← active  │
  │  $ cd ~/blog               [ blog       ]            │
  │                                                      │
  │  [github↗]  [linkedin↗]    ◉ theme   [EN] [CS]       │
  └──────────────────────────────────────────────────────┘
  ```

**Key implementation changes:**
- [ ] `components/Navbar.tsx` — replace `handleNavClick` + hash links with `next/link`. Use `usePathname()` from `next/navigation` for active detection. Desktop logo shows `~/anarchangel${pathname === '/' ? '' : pathname}`.
- [ ] `lib/translations.ts` — add `nav.home`, `nav.projects`, `nav.blog` keys (EN/CS).
- [ ] Mobile menu: replace current dropdown with full-screen overlay (new `MobileMenu.tsx` or inline).

---

## Phase 3 — Page restructure

- [ ] **`app/page.tsx`** — strip to: `Hero` + `DirectoryNav` + `Contact`. Move section flags here only for what remains.
- [ ] **`components/DirectoryNav.tsx`** (new) — `$ ls ~/` terminal block. Two cards linking to `/about` and `/projects`, styled as directory entries:
  ```
  drwxr-xr-x   about/        whoami, skills, experience
  drwxr-xr-x   projects/     now, contributions, projects
  ```
- [ ] **`app/about/page.tsx`** (new) — async server component. Flags: `show-whoami`, `show-skills`, `show-experience`. Renders `About`, `Skills`, `Experience`. CV download link at top.
- [ ] **`app/projects/page.tsx`** (new) — async server component. Flags: `show-now`, `show-github-graph`, `show-projects`. Renders `NowStatus`, `GitHubGraph`, `Projects`.

---

## Phase 4 — New content sections

### CV / Resume download (`show-cv-download` flag, default: true)
- [ ] Add `siteConfig.cvUrl: string` to `config/content.ts` (path to PDF in `/public`).
- [ ] Only visible if the url for CV is filled
- [ ] Add `[ download resume.pdf ]` button to `Hero.tsx`, styled like existing social links (same `[github↗]` pattern).
- [ ] Also render as a link at the top of `/about`.
- [ ] Create flag on Vercel: `vercel flags create show-cv-download --kind boolean`.
- [ ] Able to change dynamically from vercel? (Maybe a flag type?) - user added, please consult this and find optional solution

### "Now" status (`show-now` flag, default: true)
- [ ] Add `siteConfig.now: { text: string; updatedAt: string }` to `config/content.ts`.
- [ ] New `components/NowStatus.tsx` — renders:
  ```
  // status: <text>
  // updated: <updatedAt>
  ```
  Uses existing `commentPrefix` constant. Command: `$ cat status.txt`.
- [ ] Create flag on Vercel.

### GitHub contribution graph (`show-github-graph` flag, default: true)
- [ ] Server component `components/GitHubGraph.tsx` with `export const revalidate = 86400`.
- [ ] Fetch GitHub GraphQL contributions API using `GITHUB_TOKEN` env var.
- [ ] Map contribution levels 0–4 → `░▒▓█` shade blocks, render as a weekly heatmap grid inside `TerminalChrome`.
- [ ] Add `GITHUB_TOKEN` to `.env.local` + Vercel env vars.
- [ ] Add `siteConfig.socials.github` username parsing or add `siteConfig.githubUsername`.
- [ ] Create flag on Vercel.

### Testimonials (`show-testimonials` flag, default: false)
- [ ] Add `siteConfig.testimonials: { quote: string; name: string; role: string; company: string }[]` to `config/content.ts`.
- [ ] New `components/Testimonials.tsx` — command: `$ tail -n 3 references.log`. Each entry:
  ```
  [INFO] "quote text" — Name, Role @ Company
  ```
- [ ] Add translated empty state in `lib/translations.ts`.
- [ ] Create flag on Vercel.

---

## Phase 5 — UX polish & micro-interactions

- [ ] **Keyboard shortcuts** — `t` toggles theme picker, `f` toggles font picker, `?` shows a help overlay listing all shortcuts. Fits the power-user TUI aesthetic.
- [ ] **404 page** — terminal-style `$ cd /nonexistent → bash: cd: /nonexistent: No such file or directory`. Show `> Exit code: 1` and a link back to `~/`.
- [ ] **Page transitions** — brief CRT blink or `$ cd /about` typing animation when navigating between pages (after multi-page is live). Use `next/navigation` events.
- [ ] **Favicon** — generate a terminal cursor (`▌`) favicon in `--primary` colour per theme. Could use `app/icon.tsx` (dynamic route) or a static SVG.
- [ ] **Print / PDF stylesheet** — `@media print` hiding CRT overlays, nav, scrollbar. Clean single-column layout for resume/about printing.
- [ ] **Easter egg** — typing `sudo` in the terminal command area triggers a fun response (e.g. `Permission denied. Nice try.`).

---

## Phase 6 — Blog (future, low priority)
*Build only when content exists.*

- [ ] MDX setup (`@next/mdx` or `contentlayer`)
- [ ] `app/blog/page.tsx` — post listing (`$ ls posts/`)
- [ ] `app/blog/[slug]/page.tsx` — individual post view
- [ ] Add to Navbar tabs and `sitemap.ts`
- [ ] RSS feed (`app/feed.xml/route.ts`) — XML feed for blog posts, auto-discoverable via `<link>` in `<head>`

---

## Feature flags inventory

| Flag key              | Default | Controls                        | Status     |
|-----------------------|---------|---------------------------------|------------|
| `show-whoami`         | true    | About section                   | ✅ Live     |
| `show-skills`         | true    | Skills section                  | ✅ Live     |
| `show-experience`     | true    | Experience section              | ✅ Live     |
| `show-projects`       | false   | Projects section                | ✅ Live     |
| `show-contact`        | true    | Contact section                 | ✅ Live     |
| `show-cv-download`    | true    | CV button in Hero + /about      | ⬜ Planned  |
| `show-now`            | true    | "Now" status block              | ⬜ Planned  |
| `show-github-graph`   | true    | GitHub contribution graph       | ⬜ Planned  |
| `show-testimonials`   | false   | Testimonials section            | ⬜ Planned  |

---

## Completed

- [x] 5 runtime color themes (Matrix, Claude, Dracula, Nord, Phosphor)
- [x] 2 light themes (Paper, Solarized) with `--crt-enabled: 0`
- [x] Theme CSS generated from `lib/themes.ts` — single source of truth, no duplication in `globals.css`
- [x] Font switcher (JetBrains Mono, Fira Code, Comic Sans) with localStorage persistence
- [x] EN / CS localization
- [x] Vercel Feature Flags SDK (`flags` v4 + `@flags-sdk/vercel`)
- [x] Section flags: whoami, skills, experience, projects, contact
- [x] Vercel Analytics
- [x] CRT boot screen (session-gated)
- [x] `prefers-reduced-motion` — skips boot animation + kills CRT/carousel/typing animations
- [x] OpenGraph image (`app/opengraph-image.tsx`) sourcing content from `lib/themes.ts` + `config/content.ts`
- [x] Sitemap (`app/sitemap.ts`)
- [x] JSON-LD Person schema in `app/layout.tsx`
- [x] TUI aesthetic — TerminalChrome, ASCII icons, command-typing animations
- [x] Experience carousel (desktop 3-slot, mobile single-slot)
- [x] Contact form via Formspree
- [x] ASCII scrollbar (desktop)
- [x] `/.well-known/vercel/flags` discovery endpoint
