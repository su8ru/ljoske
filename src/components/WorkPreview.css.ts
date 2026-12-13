import { hairline } from '@/styles/common.css';
import { sprinkles, style, type } from '@/styles/design';

export const preview = style({ display: 'block', containerType: 'inline-size' });
export const frame = style([hairline, { overflow: 'hidden' }]);
export const image = style({
  width: '100%',
  aspectRatio: '16 / 9',
  objectFit: 'cover',
  transition: 'transform 360ms cubic-bezier(.2,.75,.35,1)',
  selectors: { [`${preview}:is(:hover,:focus-visible) &`]: { transform: 'scale(1.025)' } },
});
export const caption = style([
  sprinkles({ marginBlockStart: 'base', gap: 'xs' }),
  { display: 'grid' },
]);
export const heading = style([
  sprinkles({ gap: 'base' }),
  { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
]);
export const title = style([type.heading, { textWrap: 'pretty' }]);
export const arrow = style([
  type.item,
  { '@container': { '(width < 22rem)': { display: 'none' } } },
]);
export const detail = style([
  type.small,
  sprinkles({ color: 'muted', gap: 'md' }),
  { display: 'flex', alignItems: 'baseline' },
]);
export const year = style({ flexShrink: 0 });
