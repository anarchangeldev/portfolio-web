# anarchangel — portfolio
 
Personal portfolio site for Lukáš Petráček (anarchangel). Built with Next.js 16, TypeScript, and Tailwind CSS v4. Terminal/TUI aesthetic with 5 selectable color themes.

## Tech stack

| | |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 (CSS-first config) |
| Font | JetBrains Mono (Google Fonts) |
| Contact form | Formspree |
| Hosting | Vercel |

## Requirements

- **Node.js 20+** (Next.js 16 drops support for older versions)

If you're on an older Node version, use [fnm](https://github.com/Schniz/fnm) or install Node 20 LTS from [nodejs.org](https://nodejs.org).

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Create `.env.local` in the project root (already gitignored):

```env
NEXT_PUBLIC_FORMSPREE_ID=your_formspree_form_id
```

Get a form ID at [formspree.io](https://formspree.io). Without it, the contact form shows an error message on submit.

## Updating content

**All site content lives in one file: `config/content.ts`.**

You never need to touch component files to update the site. Just edit `config/content.ts`:

```
config/content.ts
├── name, nickname, location, title, bio
├── socials.github / socials.linkedin
├── languages[]         — spoken languages + level
├── skills[]            — categories with items + optional percent (0–100)
└── projects[]          — shown in dev only (hidden in production)
```

### Adding a skill

```ts
// In skills[], find the right category and add to items:
{ name: 'Kafka', percent: 55 }

// Or add a whole new category:
{ category: 'messaging', items: [{ name: 'Kafka', percent: 55 }] }
```

### Adding a project (shows up in dev only)

Uncomment the template in `config/content.ts` and fill it in:

```ts
projects: [
  {
    name: 'my-project',
    description: 'What it does and why.',
    tags: ['java', 'spring', 'postgres'],
    repoUrl: 'https://github.com/anarchangeldev/repo',
    liveUrl: '',     // leave empty to hide the [live↗] link
  },
],
```

Projects appear at `/projects` section locally. They are **not rendered** in production builds (`NODE_ENV=production`).

## Color themes

Five themes ship out of the box, selectable via the dropdown in the navbar:

| Theme | Feel |
|---|---|
| **Matrix** (default) | Black bg, green text — classic terminal |
| **Claude** | Dark bg, orange/amber — matches Claude Code CLI |
| **Dracula** | Dark purple bg, pink/purple accents |
| **Nord** | Dark navy bg, cool blue accents |
| **Phosphor** | Near-black bg, amber/gold — old CRT monitor |

Theme is stored in `localStorage` and restored on every visit without a flash (inline script in `<head>`).

### Adding a theme

1. Add an entry in `lib/themes.ts`:
   ```ts
   { id: 'mytheme', label: 'My Theme', preview: '#hexcolor' }
   ```

2. Add the CSS variables in `app/globals.css`:
   ```css
   [data-theme="mytheme"] {
     --bg:        #...;
     --surface:   #...;
     --primary:   #...;
     --secondary: #...;
     --accent:    #...;
     --border:    #...;
     --muted:     #...;
     --text-body: #...;
   }
   ```

That's it — no component changes needed.

## Project structure

```
portfolio-web/
├── app/
│   ├── layout.tsx        — root layout: font, metadata, ThemeProvider, Navbar
│   ├── page.tsx          — single-page composition of all sections
│   └── globals.css       — theme CSS variables + base styles + animations
├── components/
│   ├── ThemeProvider.tsx — React context for theme state + localStorage
│   ├── ThemeSwitcher.tsx — terminal-style dropdown in the navbar
│   ├── TerminalChrome.tsx — fake terminal window wrapper (title bar + dots)
│   ├── BlinkingCursor.tsx — CSS-animated block cursor ▌
│   ├── Navbar.tsx        — sticky top bar, mobile hamburger menu
│   ├── Hero.tsx          — typewriter animation + glowing title
│   ├── About.tsx         — bio, location, spoken languages
│   ├── Skills.tsx        — tree-view with animated progress bars
│   ├── Projects.tsx      — project card gallery (dev-only)
│   └── Contact.tsx       — Formspree contact form
├── config/
│   └── content.ts        — ALL site content (edit this file)
├── lib/
│   ├── themes.ts         — theme type definitions + theme list
│   └── useTypewriter.ts  — typewriter animation hook
└── .env.local            — NEXT_PUBLIC_FORMSPREE_ID (gitignored)
```

## Deploying to Vercel

1. Push to a GitHub repo
2. Import the repo in [vercel.com/new](https://vercel.com/new)
3. Add the environment variable `NEXT_PUBLIC_FORMSPREE_ID` in Vercel project settings → Environment Variables
4. Add your custom domain in Vercel project settings → Domains → point your DNS there

Auto-deploys on every push to `main`.
