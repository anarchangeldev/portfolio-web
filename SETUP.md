# Development Setup Guide

Setup instructions for working on this portfolio project. Works on Windows, macOS, and Linux.

---

## Prerequisites

| Tool | Version | Install |
|---|---|---|
| **Node.js** | 20+ | [nodejs.org](https://nodejs.org/) or `nvm install 20` |
| **Git** | any | [git-scm.com](https://git-scm.com/) |
| **Vercel CLI** | latest | `npm install -g vercel` |
| **Claude Code** | latest | [claude.ai/download](https://claude.ai/download) |

## 1. Clone and install

```bash
git clone https://github.com/anarchangeldev/portfolio-web.git
cd portfolio-web
git checkout devel
npm install
```

## 2. Environment variables

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_FORMSPREE_ID=xeeppoqk
FLAGS_SECRET=<ask project owner or generate with: node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))">
```

The `FLAGS_SECRET` must match the value set in Vercel project settings for flag overrides to work.

## 3. Vercel CLI login

```bash
vercel login
vercel link  # link to the existing project when prompted
```

This connects your local environment to the Vercel project for deployments and flag access.

## 4. Run the dev server

```bash
npm run dev      # starts at http://localhost:3000
npm run build    # production build (verify before deploying)
npm run lint     # ESLint
```

## 5. Deploy

Pushing to a branch auto-deploys to Vercel:

- **`devel`** → preview deployment (auto-deploys on every push)
- **`main`** → production deployment (auto-deploys on every push)

So normally you just push to `devel` and Vercel handles the rest. For a manual one-off preview:

```bash
vercel           # manual preview deployment
# NEVER run: vercel --prod  (user merges devel → main for production)
```

---

## Claude Code setup

### Install Claude Code plugins

The Vercel plugin gives Claude Code access to Vercel MCP tools (deploy, logs, flags, etc.):

```bash
npx plugins add vercel/vercel-plugin --target claude-code
```

**Windows troubleshooting:** If you get `'claude' is not recognized`, the `claude` binary isn't on your PATH. Fix:

1. Find the Claude Code binary location (usually `%LOCALAPPDATA%\Programs\claude\claude.exe` or similar)
2. Add that directory to your system PATH
3. Restart your terminal and retry the plugin install

**macOS:** Should work out of the box if Claude Code is installed normally.

### Recommended Claude Code MCP servers

These are already configured in `.claude/` for this project:

| Server | Purpose |
|---|---|
| **Claude Preview** | Live browser preview, screenshots, DOM inspection |
| **Vercel MCP** | Deploy, read logs, manage flags, search docs |

### Claude Code context files

| File | Purpose |
|---|---|
| `CLAUDE.md` | Project conventions, architecture, directives |
| `AGENTS.md` | Agent-specific instructions (Next.js version warnings) |
| `.claude/ROADMAP.md` | Full feature roadmap with checkboxes |
| `.claude/launch.json` | Dev server configurations for preview tool |

---

## Git workflow

```
main              production (auto-deploys to Vercel production)
  |
devel             development integration (auto-deploys to Vercel preview)
  |
feature/*         feature branches (e.g. feature/ui-redesign)
```

- **Always work on `devel`** (or a `feature/` branch off it)
- **Never commit directly to `main`**
- Merge: `feature/xyz` -> `devel` -> user promotes `devel` -> `main`

---

## Vercel dashboard setup (one-time, manual)

These settings should be enabled in the Vercel dashboard for the project:

1. **Skew Protection** - Project Settings -> Deployment Protection -> Skew Protection -> Enable
2. **Preview PR comments** - Project Settings -> Git -> "Comment on Pull Requests" -> Enable
3. **Environment variables** - Project Settings -> Environment Variables:
   - `NEXT_PUBLIC_FORMSPREE_ID` = `xeeppoqk` (all environments)
   - `FLAGS_SECRET` = same value as `.env.local` (all environments)
   - `GITHUB_TOKEN` = (future, for GitHub contribution graph)

## Feature flags

Flags are managed via the Vercel dashboard (Flags tab) and the Vercel Toolbar on preview deployments. Current flags:

| Flag | Type | Default | Purpose |
|---|---|---|---|
| `show-whoami` | boolean | true | Toggle About section |
| `show-skills` | boolean | true | Toggle Skills section |
| `show-experience` | boolean | true | Toggle Experience section |
| `show-projects` | boolean | false | Toggle Projects section |
| `show-contact` | boolean | true | Toggle Contact section |
| `default-theme` | string | matrix | Default theme for new visitors |
| `default-locale` | string | en | Default locale for new visitors |

To change a flag value: Vercel Dashboard -> project -> Flags tab -> click the flag -> change the value per environment.

---

## Tech stack reference

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Fonts | JetBrains Mono, Fira Code (next/font/google) |
| Hosting | Vercel |
| Analytics | @vercel/analytics + @vercel/speed-insights |
| Feature flags | flags v4 + @flags-sdk/vercel |
| Contact form | Formspree |
