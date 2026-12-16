# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal portfolio: a static Astro site (strict TypeScript, plain CSS, no UI framework), deployed to Vercel by the owner. Don't touch Vercel from here.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on `localhost:4321`. Drafts are visible here |
| `npm run check` | `astro check` only (types + content schemas) |
| `npm run build` | `astro check`, then static build to `dist/` |
| `npm run preview` | Serve `dist/` after a build |
| `npm test` | Playwright smoke + axe tests against `dist/` via `astro preview`. **Build first** |

- Single test: `npx playwright test -g "case study"`, or one viewport only with `--project=desktop` / `--project=mobile-360`.
- Node 22 (`.nvmrc`); CI reads the same file.
- Tests start their own `astro preview` on port 4321 (`playwright.config.ts`). Don't start one yourself: a stale server on 4321 is reused, so tests would run against its old build.
- First run on a new machine: `npx playwright install chromium`.
- There is no lint script. Formatting follows `.prettierrc`.
- CI (`.github/workflows/ci.yml`) runs `npm ci`, `npm run build` and `npm test` on every PR.

## Architecture

- **Content is data, validated at build time.** `src/content.config.ts` holds the Zod schemas for `projects` and `writing`. A missing field, a bad URL, empty alt text, or anything but exactly three `numbers` fails the build and names the file. Files starting with `_` are ignored.
- **Adding a project:** create `src/content/projects/<slug>.md` with the frontmatter from `src/content.config.ts`; images go in `src/assets/` by relative path. The build names any missing field.
- **`src/lib/content.ts` is the only module that queries collections.** It owns the draft rule (`draft: true` shows in dev and never ships), the sort orders, and the "exactly one `featured: true` project" check. Pages call it and never call `getCollection` themselves.
- **One component, two places:** `ProjectOverview.astro` renders the 30-second block of a project (title, summary, meta line, buttons, `NumberStrip`, screenshot). It is the featured block on the home page (`h3`, links on to the case study) and the top of `/projects/[slug]` (`h1`), so the two can't drift apart. The case study adds the diagram, the Markdown body and `TradeoffTable` from frontmatter.
- **Single sources of data:**
  - `src/data/site.ts`: name, one-liner, intro, contact links.
  - `src/data/cv.ts`: renders `/cv` *and* the home page Experience block (the first three roles).
  - `astro.config.mjs` `site`: the only place the public URL lives. Canonical, Open Graph, sitemap, RSS and the CV contact line all derive from it.
- **Images** live in `src/assets/` and are referenced by relative path, so they go through `astro:assets`. Every image needs alt text: the schema enforces it for content and the `Figure` type for `src/data`. Use `priority` only on the likely LCP image.
- **The CV is the PDF.** `/cv` has a print stylesheet, and its Download PDF button calls `window.print()`. Check print layout when you change the CV.
- **Styling:** every colour, size, space and duration is a token in `src/styles/tokens.css`. `base.css` holds globals such as `.prose`, `.label`, `.button` and `.section`. Component styles are scoped, and `:global` is used deliberately where a child component's elements need styling. Theme: light/dark follows `prefers-color-scheme`, `ThemeToggle` can pin it (`data-theme` on `<html>`, stored in localStorage), and an inline script in `BaseLayout` applies it before first paint.
- **Fonts** (Source Serif 4, IBM Plex Mono) are self-hosted under the OFL with metric-matched fallbacks in `fonts.css`, and preloaded in `BaseLayout`.

## Tests

`tests/smoke.spec.ts` loads every page template in both themes at desktop and 360px. Each page must return 200, have exactly one `h1`, have no horizontal overflow, and pass axe (WCAG 2.2 AA + best-practice). The file also covers the 404, drafts not publishing, the theme toggle, RSS and the sitemap. When you add a page or rename a slug, update its `pages` list. The `drafts are not published` test depends on `src/content/writing/draft-example.md`.

**Writing is hidden until the first post.** `hasWriting()` in `src/lib/content.ts` decides whether the nav, the footer RSS link and feed discovery show Writing, so publishing a post brings it all back with no other change. `/writing/` and `/rss.xml` still build (empty) meanwhile. `src/content/writing/_post-template.md` is a starting point for the first post. When the first post ships, add it to the `pages` list.

## Working rules (from the owner)

- Small PRs. Each PR description opens with **why this approach and what it beat**. The owner merges every PR. Never merge one yourself.
- **Ask before adding any dependency.**
- Placeholders use the form `{{NAME}}`, and sections the owner will write are marked `<!-- REWRITE IN MY VOICE -->`. Seed those with plain factual notes, not finished prose. Before each PR, run `grep -r "{{" dist` and check that only the agreed, owner-filled placeholders remain.
