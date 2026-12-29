import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sharathsphd.github.io',
  integrations: [sitemap()],
});
