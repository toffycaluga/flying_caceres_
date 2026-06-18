import { defineConfig } from 'astro/config';
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";
import robotsTxt from "astro-robots-txt";
import astroI18next from "astro-i18next";
import vercel from '@astrojs/vercel'; // <- asegúrate de que esté '/server'
import react from "@astrojs/react";
import path from 'path';

export default defineConfig({
  site:"https://theflyingmarlon.com",
  output: "static",
  // adapter: vercel({
  //   webAnalytics: {
  //     enabled: true,
  //   },
  // }),
  integrations: [
    tailwind(),
    astroI18next(),
    robotsTxt(),
    react({
      include: ['**/react/*'],
    }),
    sitemap({
      filter: (page) => {
        const url = new URL(page);
        return !url.pathname.includes("/404/") && !url.pathname.startsWith("/de/");
      },
    }),
  ],
  i18n: {
    defaultLocale: 'de',
    locales: ['en', 'es', 'pt', 'fr', 'de', 'it'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    define: {
      'import.meta.env.GOOGLE_DRIVE_API_KEY': JSON.stringify(process.env.GOOGLE_DRIVE_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve('./src'),
      },
    },
  },
});
