import { sprinkles, style, type, wide } from '@/styles/design';

export const jump = style([
  sprinkles({ columnGap: { base: 'sm', wide: 'lg' } }),
  {
    display: 'flex',
    flexWrap: 'wrap',
    '@media': { '(max-width: 23rem)': { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' } },
  },
]);
export const years = style([sprinkles({ gap: { base: 'xl', wide: 'xxl' } }), { display: 'grid' }]);
export const year = style([
  sprinkles({ gap: { base: 'base', wide: 'xl' } }),
  {
    display: 'grid',
    gridTemplateColumns: 'minmax(0,1fr)',
    alignItems: 'start',
    '@media': { [wide]: { gridTemplateColumns: '1fr 5fr' } },
  },
]);
export const label = style([
  type.section,
  { '@media': { [wide]: { position: 'sticky', top: '1rem' } } },
]);
export const current = sprinkles({ marginBlockStart: { wide: 'lg' } });
