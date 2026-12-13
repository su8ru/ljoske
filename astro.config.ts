import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env['SITE_URL'] || 'https://ljoske.su8ru.workers.dev',
  trailingSlash: 'never',
  build: { format: 'file' },
  devToolbar: { enabled: false },
  markdown: { shikiConfig: { theme: 'github-light' } },
  vite: { plugins: [vanillaExtractPlugin()] },
});
