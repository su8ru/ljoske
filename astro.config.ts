import { satteri } from '@astrojs/markdown-satteri';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import { defineConfig, fontProviders } from 'astro/config';

import { embeds } from './src/lib/embeds';

export default defineConfig({
  site: process.env['SITE_URL'] || 'https://ljoske.su8ru.workers.dev',
  trailingSlash: 'never',
  build: { format: 'file' },
  devToolbar: { enabled: false },
  markdown: {
    processor: satteri({ mdastPlugins: [embeds] }),
    shikiConfig: { theme: 'nord' },
  },
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Outfit',
      cssVariable: '--font-outfit',
      weights: ['100 900'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['Hiragino Sans', 'Noto Sans JP', 'sans-serif'],
      optimizedFallbacks: false,
    },
    {
      provider: fontProviders.google(),
      name: 'JetBrains Mono',
      cssVariable: '--font-mono',
      styles: ['normal'],
      fallbacks: ['monospace'],
      optimizedFallbacks: false,
    },
    {
      // OGP 用。日本語を分割せず Takumi に渡すために TTF を使う。
      provider: fontProviders.google(),
      name: 'Noto Sans JP',
      cssVariable: '--font-og-japanese',
      weights: [700],
      styles: ['normal'],
      subsets: ['japanese'],
      formats: ['ttf'],
      fallbacks: [],
    },
  ],
  vite: { plugins: [vanillaExtractPlugin()] },
});
