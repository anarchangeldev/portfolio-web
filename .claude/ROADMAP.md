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

## Phase 0 — Invisible / infrastructure
*No visible layout changes. Do first.*

- [ ] **`prefers-reduced-motion`** — `@media (prefers-reduced-motion: reduce)` in `globals.css` cutting CRT flicker, carousel and command-typing delays. Check in `BootScreen.tsx` to skip animation when media query matches.
- [ ] **Per-theme effect variables** — add `--crt-enabled: 1` (dark themes) / `--crt-enabled: 0` (light themes) to each `[data-theme]` block. `.crt-overlay` and `.crt-flicker-layer` read `opacity: var(--crt-enabled, 1)`. Lets each theme declaratively opt out of CRT effects; Paper and Solarized ship with it off.
- [ ] **OpenGraph image** — `app/opengraph-image.tsx` using `@vercel/og` (Edge runtime). Themed card: name, role, tagline. Update `metadataBase` in `app/layout.tsx`.
- [ ] **Sitemap** — `app/sitemap.ts` exporting `/`, `/about`, `/projects`.
- [ ] **Structured data** — JSON-LD `Person` schema in `app/layout.tsx`.

---

## Phase 1 — Light themes

Add two new themes to `lib/themes.ts` and `app/globals.css`. ThemeSwitcher picks them up automatically.

- [ ] **Paper** theme (`id: 'paper'`)
  ```css
  [data-theme="paper"] {
    --bg:         #f5f0e8;
    --surface:    #ede8df;
    --primary:    #2d6a4f;
    --secondary:  #52b788;
    --accent:     #1b6ca8;
    --border:     #c8bfb0;
    --muted:      #8a7f72;
    --text-body:  #1a1a1a;
    --crt-enabled: 0;        /* disables CRT overlay + flicker */
  }
  ```

- [ ] **Solarized** theme (`id: 'solarized'`)
  ```css
  [data-theme="solarized"] {
    --bg:         #fdf6e3;
    --surface:    #eee8d5;
    --primary:    #268bd2;
    --secondary:  #2aa198;
    --accent:     #cb4b16;
    --border:     #d3cbb8;
    --muted:      #93a1a1;
    --text-body:  #586e75;
    --crt-enabled: 0;
  }
  ```

- [ ] Update `ThemeName` type in `lib/themes.ts` to include `'paper' | 'solarized'`.
- [ ] Add preview swatches: Paper `#2d6a4f`, Solarized `#268bd2`.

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
  │  [github↗]  [linkedin↗]    ◉ theme   [EN] [CS]      │
  └──────────────────────────────────────────────────────┘
  ```

**Key implementation changes:**
- `components/Navbar.tsx` — replace `handleNavClick` + hash links with `next/link`. Use `usePathname()` from `next/navigation` for active detection. Desktop logo shows `~/anarchangel${pathname === '/' ? '' : pathname}`.
- `lib/translations.ts` — add `nav.home`, `nav.projects`, `nav.blog` keys (EN/CS).
- Mobile menu: replace current dropdown with full-screen overlay (new `MobileMenu.tsx` or inline).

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

## Phase 5 — Blog (future, low priority)
*Build only when content exists.*

- [ ] MDX setup (`@next/mdx` or `contentlayer`)
- [ ] `app/blog/page.tsx` — post listing (`$ ls posts/`)
- [ ] `app/blog/[slug]/page.tsx` — individual post view
- [ ] Add to Navbar tabs and `sitemap.ts`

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
- [x] EN / CS localization
- [x] Vercel Feature Flags SDK (`flags` v4 + `@flags-sdk/vercel`)
- [x] Section flags: whoami, skills, experience, projects, contact
- [x] Vercel Analytics
- [x] CRT boot screen (session-gated)
- [x] TUI aesthetic — TerminalChrome, ASCII icons, command-typing animations
- [x] Experience carousel (desktop 3-slot, mobile single-slot)
- [x] Contact form via Formspree
- [x] ASCII scrollbar (desktop)
- [x] `/.well-known/vercel/flags` discovery endpoint
