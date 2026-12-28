@AGENTS.md

# Portfolio — Claude Code context

> **Maintenance note:** Keep this file up to date. When adding components, hooks, config keys, CSS patterns, or architectural decisions, add a brief note here so future sessions have accurate context. Not every detail — just things that aren't obvious from reading the code.

> **Roadmap:** What is still open lives in **`.claude/ROADMAP.md`**. Remove an item when it is done.

> **Handbook:** How the site is laid out and why, and how to add a project: **`docs/prirucka.md`** (in Czech). Whoever changes a page or a section updates the handbook too.

> **Deployments:** Pushing to `devel` auto-deploys a Vercel preview. Pushing to `main` auto-deploys to production. NEVER run `vercel --prod`. You can run `vercel` for a manual preview deploy, but pushing to `devel` is usually enough. The user promotes devel → main for production.

> **Config reuse:** Always import from existing config/lib files (`config/content.ts`, `lib/themes.ts`, `lib/translations.ts`, etc.) rather than duplicating values. If a value is needed somewhere new, export it from its canonical source — never copy-paste constants.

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
npm test         # counters of articles and the emoji (Node 22.18+)
```

Node.js 20+ required.

The repository is meant to be public: no secrets, no customer or employer internals, no family data from Rodokmen.

## Content & config

All user-facing data lives in **`config/content.ts`**. Do not hardcode content inside components.

`siteConfig` there holds name, socials, skills and jobs (`main: true` marks the current one; `descriptionKey` points to
`lib/translations.ts`). Skills have no percentages on purpose: Lukáš finds them meaningless.

**Main site (`/`):** texts and the project list live in `config/site.ts`, components in `components/site/`,
styles in `app/(site)/`. `/about` redirects to the section of the home page.
`/projects` lists everything by `categories`, including `listed` entries without a page (dl). Its looks share one markup and differ only in CSS
under `html[data-projects]`, restored before paint by a script in the layout (`lib/projectViews.ts`).
Texts Lukáš hasn't approved yet live only in `config/drafts.ts`; a project there is a draft (`isDraft`): noindex, no sitemap, no share image. The CV is the page `/cv`; after changing its
content run `node scripts/cv.mjs` against a running server to regenerate the PDFs in `public/media/`.
It has three designs (`cvDesigns` in `config/site.ts`, first = default, others at `/cv?design=<id>`) over one markup in
`CvPage.tsx`; a design is only CSS, `--u` is one millimetre of the A4 sheet. `cvFile()` gives the PDF of a design and language.
Avitus used to be Rodokmen and then Matrikář; `next.config.ts` redirects the old addresses.
The share images (`app/(site)/opengraph-image.png`, `public/share/<slug>.png` per project) are drawn from the home page
the same way: `node scripts/og.mjs`.
Links to a project go through `components/site/ProjectLink.tsx`, which flies from the element marked `data-tile`
to the icon marked `data-dive-target` (`dive.ts`, native View Transitions; without support or with reduced motion it is a plain link).
**Articles (`/articles`)** are data in `config/articles.ts`: paragraphs with `code` and [links](), or blocks of code. Czech and English
are written separately, not translated. Every fact in them needs a source (repository, history, Lukáš); never invent his experiences or opinions.

Project pages go from a short lead and a demo down to `Deep`, the nerdy spec sheet at the bottom.

Views and reactions: `lib/articleStats.ts` (store and both handlers of `/api/articles`, tests in `tests/`), read in the browser by
`components/site/articleStats.ts`, so the pages stay static. Without a store the counters stay hidden. Production and previews share
one Redis under different key prefixes. A production build uses memory only with `ARTICLE_STATS=memory`. Limits (kinds per article,
reactions per visitor) are checked inside Lua scripts, so two writes at once can't pass them. Slugs are names of counters.
Reactions come from `config/emoji.json`, made by `node scripts/emoji.mjs` from Unicode data and loaded only when `EmojiPicker` opens.
Nothing that could spell a word may get in (letters, digits, signs, flags, clocks, arrows; only 🆗 and 💯 are allowed by name); `tests/emoji.test.mjs` watches that.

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

## Environment

`.env.local` (gitignored):
```
NEXT_PUBLIC_FORMSPREE_ID=xeeppoqk
GITHUB_TOKEN=<read:user, for the contribution graph; optional>
```

Use `NEXT_PUBLIC_` prefix for any client-side env var. Mirror in Vercel project settings for production.

## Deployment

Vercel. Two auto-deploy branches:
- **`devel`** → preview deployment (auto-deploys on push)
- **`main`** → production deployment (auto-deploys on push)

Workflow: push to `devel` → verify on preview URL → user merges `devel` → `main` for production.
