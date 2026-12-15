import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.cabinet-samuel-glaume.com',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/blog/tag/') && !/\/blog\/\d+\/$/.test(page),
      serialize(item) {
        item.lastmod = new Date().toISOString();
        return item;
      },
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
});
