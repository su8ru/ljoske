import { sprinkles, style, wide } from '@/styles/design';

export const works = style([
  sprinkles({ columnGap: 'xl', rowGap: { base: 'xl', wide: 'xxl' } }),
  {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    '@media': { [wide]: { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' } },
  },
]);
