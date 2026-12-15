// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

import { GUIDES_DATE, guides } from './src/constants/guides.ts';

const SITE = 'https://ciriloreyes.com';
const guideLastmod = new Map(guides.map((guide) => [`${SITE}/guias/${guide.slug}/`, `${GUIDES_DATE}T00:00:00.000Z`]));
const buildTime = new Date().toISOString();

// https://astro.build/config
export default defineConfig({
  site: SITE,
  integrations: [
    sitemap({
      // <lastmod> ISO 8601: las guías usan la fecha de su contenido; el resto, la del build.
      serialize(item) {
        item.lastmod = guideLastmod.get(item.url) ?? buildTime;
        return item;
      }
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
