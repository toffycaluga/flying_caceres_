import { defineConfig } from 'astro/config';
import tailwind from "@astrojs/tailwind";
import robotsTxt from "astro-robots-txt";
import astroI18next from "astro-i18next";
import vercel from '@astrojs/vercel/server';


import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  output:"server",
  adapter:vercel(),
  integrations: [tailwind(), astroI18next(), robotsTxt(), react({
    include: ['**/react/*'],

  })],
  i18n: {
    defaultLocale: 'es',
    locales: ['en', 'es', 'pt', 'fr', 'de', 'it'],
    routing: {
      prefixDefaultLocale: false
    }
  },
});