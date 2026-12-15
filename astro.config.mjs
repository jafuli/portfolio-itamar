// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // The one place the public URL lives. Change it here when a custom domain arrives:
  // canonical links, Open Graph URLs, the sitemap and the RSS feed all derive from it.
  site: 'https://portfolio-itamar.vercel.app',
  output: 'static',
  integrations: [mdx(), sitemap()],
  // The whole stylesheet is a few KB; inlining it removes the only render-blocking request.
  build: { inlineStylesheets: 'always' },
});
