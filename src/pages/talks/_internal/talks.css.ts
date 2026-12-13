import { hairline } from '@/styles/common.css';
import { sprinkles, style, type, wide } from '@/styles/design';

export const gallery = style([
  sprinkles({ columnGap: 'lg', rowGap: { wide: 'xxl' } }),
  {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    '@media': { [wide]: { gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' } },
  },
]);
export const talk = style([
  sprinkles({ gap: { base: 'md', wide: 'base' }, paddingBlock: { base: 'base', wide: 'none' } }),
  {
    display: 'grid',
    alignItems: 'start',
    gridTemplateColumns: '30% minmax(0, 1fr)',
    '@media': { [wide]: { gridTemplateColumns: 'minmax(0, 1fr)' } },
  },
]);
export const cover = style([
  hairline,
  { width: '100%', aspectRatio: '16 / 9', borderRadius: '0.25rem' },
]);
export const caption = style([sprinkles({ gap: 'xs' }), { display: 'grid' }]);
export const metadata = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
});
export const title = style([type.label, { textWrap: 'pretty' }]);
export const event = style([type.small, sprinkles({ color: 'muted' }), { textWrap: 'pretty' }]);
