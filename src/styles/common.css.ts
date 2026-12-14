import { style } from '@vanilla-extract/css';

import { colors, space, type, wide } from './theme.css';

export const wrap = style({
  width: `min(70rem, 100% - 2 * ${space.gutter})`,
  marginInline: 'auto',
});

export const reading = style([wrap, { maxWidth: '45rem' }]);
export const narrow = style([wrap, { maxWidth: '54rem' }]);

export const twoColumnImageSizes = `auto, ${wide} 50vw, 100vw`;

export const period = style({
  display: 'inline-block',
  width: '.16em',
  aspectRatio: '1',
  borderRadius: '50%',
  backgroundColor: colors.accent,
  transform: 'translate(.06em,.006em)',
});

export const dotted = style({
  backgroundImage: `radial-gradient(circle, color-mix(in oklch, ${colors.rule} 70%, transparent) 1px, transparent 1.15px)`,
  backgroundSize: '1.375rem 1.375rem',
  backgroundPosition: 'center top',
});

export const page = style({
  paddingBlockStart: space.xl,
  '@media': { [wide]: { paddingBlockStart: space.xxxl } },
});

export const pageHead = style({
  display: 'flex',
  alignItems: 'baseline',
  flexWrap: 'wrap',
  gap: space.base,
  justifyContent: 'space-between',
  marginBlockEnd: space.xl,
  '@media': { [wide]: { marginBlockEnd: space.xxl } },
});

export const pageTitle = style([
  type.page,
  {
    display: 'flex',
    alignItems: 'baseline',
    gap: space.sm,
    '::after': {
      content: '""',
      display: 'block',
      width: '.16em',
      aspectRatio: '1',
      borderRadius: '50%',
      backgroundColor: colors.accent,
    },
  },
]);

export const link = style([
  type.label,
  {
    display: 'inline-flex',
    alignItems: 'center',
    gap: space.sm,
    width: 'fit-content',
    minHeight: '2.75rem',
    selectors: {
      '&:hover': {
        textDecoration: 'underline',
        textUnderlineOffset: '.3em',
        textDecorationThickness: '1px',
      },
    },
  },
]);

export const navLink = style([
  type.nav,
  {
    display: 'flex',
    alignItems: 'center',
    minHeight: '2.75rem',
    textDecoration: 'underline 2px transparent',
    textUnderlineOffset: '.35em',
    textDecorationSkipInk: 'none',
    transition: 'text-decoration-color 160ms ease',
    selectors: {
      '&:is(:hover, :focus-visible)': { color: 'inherit', textDecorationColor: colors.highlight },
      '&[aria-current]': { textDecorationColor: colors.primary },
    },
  },
]);

export const inlineLink = style({
  color: colors.link,
  textDecoration: 'underline',
  textDecorationThickness: '1px',
  textUnderlineOffset: '.22em',
  selectors: { '&:hover': { textDecorationThickness: '2px' } },
});

export const meta = style([
  type.small,
  {
    display: 'inline-flex',
    alignItems: 'center',
    gap: space.sm,
    color: colors.muted,
    whiteSpace: 'nowrap',
    fontVariantNumeric: 'tabular-nums',
  },
]);

export const note = style([
  type.small,
  {
    fontWeight: 330,
    color: `color-mix(in oklch, ${colors.muted} 90%, ${colors.canvas})`,
  },
]);

export const jump = style({
  display: 'flex',
  flexWrap: 'wrap',
  columnGap: space.sm,
  '@media': {
    '(max-width: 23rem)': { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' },
    [wide]: { columnGap: space.lg },
  },
});
const border = { borderTop: `1px solid ${colors.rule}` };
export const divider = style(border);
export const mobileDivider = style({ '@media': { [`not all and ${wide}`]: border } });
export const avatarFrame = style({
  border: `6px solid ${colors.primary}`,
  borderRadius: '50%',
});
const underline = {
  backgroundImage: `linear-gradient(transparent 65%, ${colors.accent} 65% 92%, transparent 92%)`,
};
export const marker = style(underline);
export const targetMarker = style({ selectors: { 'a:target &': underline } });
export const arrow = style({
  transition: 'transform 180ms ease-out',
  selectors: { 'a:is(:hover,:focus-visible) &': { transform: 'translateX(.22em)' } },
});

export const visuallyHidden = style({
  position: 'absolute',
  width: '1px',
  height: '1px',
  overflow: 'hidden',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
});

export const currentLabel = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '.5em',
  color: colors.link,
  whiteSpace: 'nowrap',
  '::before': {
    content: '""',
    width: '.5em',
    aspectRatio: '1',
    borderRadius: '50%',
    backgroundColor: colors.primary,
    boxShadow: `0 0 0 .25rem color-mix(in oklch, ${colors.primary} 32%, transparent)`,
  },
});
