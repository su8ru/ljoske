import { satteri } from '@astrojs/markdown-satteri';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import { defineConfig } from 'astro/config';

import { embeds } from './src/lib/embeds';

export default defineConfig({
  site: process.env['SITE_URL'] || 'https://ljoske.su8ru.workers.dev',
  trailingSlash: 'never',
  build: { format: 'file' },
  devToolbar: { enabled: false },
  markdown: {
    processor: satteri({ mdastPlugins: [embeds] }),
    shikiConfig: { theme: 'github-light' },
  },
  vite: { plugins: [vanillaExtractPlugin()] },
});
