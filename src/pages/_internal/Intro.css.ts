import { avatarFrame } from '@/styles/common.css';
import { sprinkles, style, type, wide } from '@/styles/design';

export const intro = style([
  sprinkles({
    paddingBlockStart: { base: 'lg', wide: 'xl' },
    paddingBlockEnd: { base: 'xxl', wide: 'xxxl' },
    rowGap: 'base',
  }),
  {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 1fr)',
    alignItems: 'center',
    '@media': { [wide]: { gridTemplateColumns: 'minmax(0, 1.12fr) minmax(0, 1fr)' } },
  },
]);

export const name = style([
  type.name,
  {
    display: 'flex',
    alignItems: 'baseline',
    '@media': { [wide]: { alignSelf: 'end' } },
  },
]);

export const portrait = style({
  position: 'relative',
  display: 'grid',
  placeItems: 'center',
  justifySelf: 'center',
  width: '72%',
  maxWidth: '17rem',
  aspectRatio: '1',
  '@media': { [wide]: { gridColumn: '2', gridRow: '1/3' } },
});
export const decoration = style({
  position: 'absolute',
  inset: 0,
  width: '100%',
  overflow: 'visible',
});
export const frame = style([avatarFrame, { position: 'relative', width: '100%' }]);
export const avatar = style({ width: '100%' });

export const copy = style({
  containerType: 'inline-size',
  gridColumn: '1/-1',
  '@media': { [wide]: { gridColumn: '1', alignSelf: 'start' } },
});
export const bio = style([type.lead, { textWrap: 'pretty' }]);
export const phrase = style({ display: 'inline-block' });
export const links = style([
  sprinkles({ columnGap: 'lg', marginBlockStart: 'md' }),
  {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, max-content)',
    '@container': {
      '(width >= 32rem)': { gridTemplateColumns: 'repeat(4, max-content)' },
      '(width < 17rem)': { gridTemplateColumns: '1fr' },
    },
  },
]);
