import { sprinkles, style, type } from '@/styles/design';

export const credits = style([
  type.small,
  sprinkles({ color: 'text.primary', columnGap: 'base', rowGap: 'xs' }),
  { display: 'flex', flexWrap: 'wrap' },
]);
export const hash = sprinkles({ color: 'text.secondary' });
