import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://amirhosseini-vel.github.io',
  integrations: [sitemap()],
});
