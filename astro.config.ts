import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://su8ru.dev',
  trailingSlash: 'never',
  build: { format: 'file' },
  devToolbar: { enabled: false },
  markdown: { shikiConfig: { theme: 'github-light' } },
  vite: { plugins: [vanillaExtractPlugin()] },
});
