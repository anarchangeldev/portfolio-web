# anarchangel.cz

My portfolio: who I am, what I do at work and the tools I build for myself.

**[anarchangel.cz](https://www.anarchangel.cz)** · **[the terminal](https://www.anarchangel.cz/terminal)**

[![I build my own tools.](app/%28site%29/opengraph-image.png)](https://www.anarchangel.cz)

## Worth a look

- **Flying into a project.** Click a tile and the camera goes through it: the icon lands exactly where it
  sits on the next page. Native View Transitions, no animation library.
  [`dive.ts`](components/site/dive.ts)
- **A terminal that works.** Files, pipes, `&&`, tab completion and history, and a vault with three puzzles.
  The shell is plain logic without React: text and state in, lines and an effect out.
  [`shell.ts`](components/terminal/shell.ts)
- **Two languages, checked by the compiler.** Every text is a `{ cs, en }` pair, so a missing translation
  does not build. [`site.ts`](config/site.ts)
- **PDFs and share images drawn from the site itself.** A small script drives headless Chrome over its
  debugging protocol, so the CV and the previews never drift from the pages. [`scripts/`](scripts)

Built with Next.js 16, React 19, TypeScript and plain CSS. The only other packages at runtime are three small
ones from Vercel, for visitor statistics and comments on previews.

## Run it

Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000). Optional variables go to `.env.local`:

- `NEXT_PUBLIC_FORMSPREE_ID`: where the contact form sends messages
- `GITHUB_TOKEN`: with the `read:user` scope, for the contribution graph; it also raises GitHub's limit for reading releases
- `SIDEQUEST_RELEASES_TOKEN`: a fine-grained token for the private `sidequest` repository only, with read access to
  *Contents*. Its releases then show on the project page. Only the server uses it; without it the section is missing

Views and reactions of articles are kept in memory during development. The deployed site keeps them in Redis
behind the REST interface that Upstash uses, hosted anywhere: `KV_REST_API_URL` is its address and `KV_REST_API_TOKEN`
its token. Without them the counters stay hidden.
`npm test` checks that part and needs Node.js 22.18 or newer; the scripts for Redis are tested only where `lua` is installed.

The emoji and their names in `config/emoji.json` come from [Unicode](https://www.unicode.org) under
[its licence](config/emoji.LICENSE.txt); `node scripts/emoji.mjs` makes the file again.

## Where things are

```
app/(site)/            the site: pages, styles, colours in tokens.css
app/(terminal)/        the terminal, a separate root layout at /terminal
components/site/       sections, project pages and their demos
components/terminal/   shell, file system, puzzles and the screen
config/                texts, projects, jobs
docs/                  the handbook and a template of a project page
scripts/               CV as PDF, share images
```

What each page is for, why it looks the way it does and how to add a project is in the
[handbook](docs/prirucka.md) (in Czech).

After changing texts, regenerate the files against a running server:

```bash
node scripts/cv.mjs
node scripts/og.mjs
```

## How it is made

I decide and review, [Claude Code](https://claude.com/claude-code) writes a good part of the code. The rules it
follows are in [`CLAUDE.md`](CLAUDE.md).

## Licence

All rights reserved. Read it, take ideas from it, and ask me before you reuse a part of it. See [LICENSE](LICENSE).
