import { narrow, reading } from '@/styles/common.css';
import { sprinkles, style, type, wide } from '@/styles/design';

export const header = style([sprinkles({ marginBlockEnd: { base: 'lg', wide: 'xl' } })]);
export const bar = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
});
export const title = style([
  type.title,
  sprinkles({ marginBlockStart: 'base' }),
  { textWrap: 'pretty' },
]);
export const description = style([type.lead, sprinkles({ marginBlockStart: 'xs' })]);
export const details = sprinkles({ marginBlockStart: 'md' });
export const links = style([
  sprinkles({ marginBlockStart: 'sm', columnGap: 'lg' }),
  { display: 'flex', flexWrap: 'wrap' },
]);
export const cover = style([sprinkles({ marginBlockEnd: { base: 'xl', wide: 'xxl' } })]);
export const text = style([reading, { width: '100%' }]);
export const gallery = style([
  sprinkles({ gap: 'lg', marginBlockStart: 'xxl' }),
  {
    display: 'grid',
    gridTemplateColumns: 'minmax(0,1fr)',
    '@media': { [wide]: { gridTemplateColumns: 'repeat(2, minmax(0,1fr))' } },
  },
]);
export const related = style([narrow, sprinkles({ marginBlockStart: 'xxl' }), { width: '100%' }]);
export const subtitle = style([type.item, sprinkles({ marginBlockEnd: 'base' })]);
export const back = sprinkles({ marginBlockStart: 'xxl' });
