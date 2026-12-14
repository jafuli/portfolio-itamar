/**
 * Content schemas. Every project and post is one Markdown/MDX file, validated
 * here at build time: a missing field, a bad URL or an image without alt text
 * fails `npm run build` with the file name and the field.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Alt text is required, and must say something: an empty string fails the build. */
const altText = z.string().trim().min(1, 'Alt text is required: describe what the image shows.');

/** One figure in the numbers strip, e.g. { value: "40 ms", label: "p95 search" }. */
const keyNumber = z.object({
  value: z.string().min(1),
  label: z.string().min(1),
});

/** A row of a case study's trade-off table: what was decided, and what it beat. */
const tradeoff = z.object({
  decision: z.string(),
  chose: z.string(),
  over: z.string(),
  because: z.string(),
});

const projects = defineCollection({
  // Files starting with an underscore are ignored, for notes and templates.
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) => {
    /** An image from src/assets with its alt text and an optional caption. */
    const figure = z.object({
      src: image(),
      alt: altText,
      caption: z.string().optional(),
    });

    return z.object({
      title: z.string(),
      /** The one sentence a reviewer reads first. */
      summary: z.string(),
      /** Exactly one project is featured on the home page (enforced in src/lib/content.ts). */
      featured: z.boolean().default(false),
      /** Sort order on /projects, ascending. */
      order: z.number().int().default(100),
      role: z.string(),
      timeline: z.string(),
      stack: z.array(z.string()).min(1),
      links: z
        .object({
          live: z.url().optional(),
          code: z.url().optional(),
        })
        .default({}),
      /** Exactly three: the strip is designed for three and reads as a claim, not a dashboard. */
      numbers: z.array(keyNumber).length(3),
      screenshot: figure,
      /** Full-width system diagram, shown below the 30-second block. */
      diagram: figure.optional(),
      tradeoffs: z.array(tradeoff).default([]),
      draft: z.boolean().default(false),
    });
  },
});

const writing = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    /** Used for the list, RSS and Open Graph. */
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** Drafts render in `astro dev` and are left out of production builds. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, writing };
