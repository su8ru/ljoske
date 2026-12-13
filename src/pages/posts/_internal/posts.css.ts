import { divider, link } from '@/styles/common.css';
import { sprinkles, style, type } from '@/styles/design';

export const empty = style([type.body, sprinkles({ gap: 'md' }), { display: 'grid' }]);
export const post = style([sprinkles({ paddingBlock: 'xl', gap: 'md' }), { display: 'grid' }]);
export const info = style([
  type.small,
  { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
]);
export const headline = style([type.heading, { textWrap: 'pretty' }]);
export const excerpt = style([type.body, sprinkles({ color: 'muted' })]);
export const related = style([link, sprinkles({ color: 'muted' })]);
export const header = sprinkles({ marginBlockEnd: { base: 'xl', wide: 'xxl' } });
export const title = style([type.title, sprinkles({ marginBlockStart: 'lg' })]);
export const below = style([
  divider,
  sprinkles({ marginBlockStart: 'xxl', paddingBlockStart: 'lg', gap: 'md' }),
  { display: 'grid' },
]);
