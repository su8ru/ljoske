import { divider, link, note } from '@/styles/common.css';
import { sprinkles, style, type, wide } from '@/styles/design';

export const empty = style([type.body, sprinkles({ gap: 'md' }), { display: 'grid' }]);
export const post = style([sprinkles({ paddingBlock: 'xl', gap: 'md' }), { display: 'grid' }]);
export const info = style([
  type.small,
  { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
]);
export const headline = type.heading;
export const excerpt = style([
  type.body,
  sprinkles({ color: 'text.secondary' }),
  {
    display: '-webkit-box',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: 3,
    overflow: 'hidden',
    '@media': { [wide]: { WebkitLineClamp: 2 } },
  },
]);
export const related = style([link, sprinkles({ color: 'text.secondary' })]);
export const header = sprinkles({ marginBlockEnd: { base: 'xl', wide: 'xxl' } });
export const title = style([type.title, sprinkles({ marginBlockStart: 'lg' })]);
export const below = style([
  divider,
  sprinkles({
    marginBlockStart: 'xxl',
    paddingBlockStart: 'xl',
    gap: { base: 'lg', wide: 'xl' },
  }),
  { display: 'grid' },
]);
export const pagination = style([
  sprinkles({ gap: { base: 'lg', wide: 'xxl' } }),
  { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', alignItems: 'start' },
]);
const adjacent = style([type.label, sprinkles({ gap: 'sm' }), { display: 'grid' }]);
export const newer = style([adjacent, { justifySelf: 'start' }]);
export const older = style([
  adjacent,
  { justifySelf: 'end', placeItems: 'start end', textAlign: 'right' },
]);
export const beginning = style([note, { textAlign: 'right' }]);
export const back = style([link, { justifySelf: 'center' }]);
