import { defineConfig } from 'vite-plus';

export default defineConfig({
  fmt: {
    astro: true,
    singleQuote: true,
    sortImports: { groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'] },
    sortPackageJson: { sortScripts: true },
    ignorePatterns: ['.astro/**', 'dist/**', 'src/content/**', 'pnpm-lock.yaml'],
  },
  lint: {
    options: { typeAware: true, typeCheck: false },
    ignorePatterns: ['.astro/**', 'dist/**'],
    overrides: [
      {
        files: ['src/{pages,layouts,components}/**/*.css.ts'],
        rules: {
          'no-restricted-imports': [
            'error',
            {
              paths: [
                {
                  name: '@vanilla-extract/css',
                  message: 'テーマを共有するため @/styles/design を使ってください。',
                },
                {
                  name: '@vanilla-extract/sprinkles',
                  message: '定義済みの余白と色を @/styles/design から読み込んでください。',
                },
              ],
            },
          ],
        },
      },
    ],
  },
});
