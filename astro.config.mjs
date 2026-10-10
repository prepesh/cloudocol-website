// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { work } from './src/data/work.ts';

// The canonical production URL. Override at build time with SITE_URL.
const site = process.env.SITE_URL ?? 'https://www.cloudocol.com';

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // Keep error and placeholder pages (which are noindex) out of the sitemap.
      filter: (page) => {
        const path = new URL(page).pathname;
        if (path.startsWith('/404')) return false;
        return !work.some((w) => w.placeholder && path.startsWith(`/work/${w.slug}`));
      },
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
});
