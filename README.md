# Portfolio

Personal portfolio: a static [Astro](https://astro.build) site deployed to Vercel.

## Commands

| Command           | What it does                                               |
| ----------------- | ---------------------------------------------------------- |
| `npm run dev`     | Local dev server at `localhost:4321` (drafts visible)      |
| `npm run build`   | Type check (`astro check`), then build to `dist/`          |
| `npm run preview` | Serve the production build                                 |
| `npm test`        | Playwright smoke test + axe on every page (build first)    |

First test run on a new machine: `npx playwright install chromium`.

## Where things live

```
astro.config.mjs          site URL (the only place it is set)
src/content.config.ts     Zod schemas for projects and writing
src/content/projects/     one .md/.mdx file per project
src/content/writing/      one .md/.mdx file per post (draft: true = not published)
src/data/site.ts          name, one-liner, contact links
src/data/cv.ts            the CV: renders /cv and the home Experience block
src/styles/tokens.css     every colour, size, space and duration
src/lib/content.ts        the only module that queries collections
```

### Add a project

Add `src/content/projects/<slug>.md` with the frontmatter in
`src/content.config.ts`. The build fails, naming the file and field, if anything is
missing — including alt text on the screenshot or diagram. Images go in
`src/assets/` and are referenced by relative path.

### Print the CV

`/cv` is also the PDF: its print stylesheet lays it out as a document, and the
Download PDF button opens the browser's print dialog ("Save as PDF").

## Deploy

Import the repository in Vercel; it detects Astro and needs no configuration.
When a custom domain arrives, change `site` in `astro.config.mjs`.

Fonts: Source Serif 4 and IBM Plex Mono, self-hosted under the SIL Open Font
Licence (see `src/assets/fonts/`).
