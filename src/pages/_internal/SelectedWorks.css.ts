import { sprinkles, style, wide } from '@/styles/design';

export const exhibition = style([
  sprinkles({ rowGap: { base: 'xl', wide: 'xxl' }, columnGap: 'lg' }),
  {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    alignItems: 'start',
    '@media': { [wide]: { gridTemplateColumns: 'repeat(12, minmax(0, 1fr))' } },
  },
]);
export const featured = style({ '@media': { [wide]: { gridColumn: '1/8' } } });
export const right = style([
  sprinkles({ marginBlockStart: { wide: 'xxxl' } }),
  { '@media': { [wide]: { gridColumn: '8/-1' } } },
]);
export const left = style([
  sprinkles({ marginBlockStart: { wide: 'xxl' } }),
  { '@media': { [wide]: { gridColumn: '1/6' } } },
]);
export const last = style({ '@media': { [wide]: { gridColumn: '7/-1' } } });
