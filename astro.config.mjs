import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://meleria.com',
  output: 'server',
  adapter: vercel({
    maxDuration: 25,
  }),
  security: {
    checkOrigin: false,
  },
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      filter: (page) => !page.includes('/admin') && !page.includes('/trabajos'),
    }),
  ],
  compressHTML: true,
  vite: {
    server: {
      allowedHosts: ['.trycloudflare.com', '.lhr.life', 'localhost', '.vercel.app'],
    },
  },
});
