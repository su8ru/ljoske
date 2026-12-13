import { currentLabel, divider } from '@/styles/common.css';
import { sprinkles, style, type, wide } from '@/styles/design';

export const row = style([
  divider,
  sprinkles({ columnGap: 'xl' }),
  {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    alignItems: 'baseline',
    '@media': { [wide]: { gridTemplateColumns: '11rem minmax(0, 1fr)' } },
  },
]);
export const regular = sprinkles({ paddingBlock: 'lg', rowGap: 'sm' });
export const compact = sprinkles({ paddingBlock: 'base', rowGap: 'xs' });
export const metadata = style([
  sprinkles({ gap: 'base' }),
  {
    display: 'grid',
    gridTemplateColumns: 'minmax(4.75rem, max-content) minmax(0, 1fr)',
    alignItems: 'baseline',
  },
]);
export const source = style([
  type.small,
  sprinkles({ color: 'link', gap: 'xs' }),
  { display: 'inline-flex', alignItems: 'center', overflowWrap: 'anywhere' },
]);
export const content = style([sprinkles({ gap: 'sm' }), { display: 'grid', minWidth: 0 }]);
export const title = style([
  type.label,
  sprinkles({ gap: 'lg' }),
  {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    textWrap: 'pretty',
  },
]);
export const related = style([
  type.small,
  sprinkles({ color: 'link', gap: 'sm' }),
  { display: 'inline-flex', alignItems: 'center', width: 'fit-content' },
]);
export const start = sprinkles({ color: 'ink' });
export const current = style([currentLabel, type.small, { flexShrink: 0 }]);
export const future = sprinkles({ color: 'muted' });
export const currentTitle = style([
  sprinkles({ gap: 'base' }),
  { display: 'flex', alignItems: 'center' },
]);
export const description = style([
  type.small,
  sprinkles({ color: 'muted' }),
  { whiteSpace: 'pre-line', textWrap: 'pretty' },
]);
