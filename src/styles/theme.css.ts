import { assignVars, createGlobalTheme, globalStyle, styleVariants } from '@vanilla-extract/css';

import { paletteColors } from './palette';

export const colors = createGlobalTheme(':root', paletteColors);

export const wide = '(min-width: 48rem)';

const layoutSpace = createGlobalTheme(':root', { section: '4.5rem', gutter: '1.25rem' });
globalStyle(':root', {
  '@media': {
    [wide]: { vars: assignVars(layoutSpace, { section: '6rem', gutter: '2.5rem' }) },
  },
});

export const space = {
  none: '0',
  xs: '0.25rem',
  sm: '0.5rem',
  md: '0.75rem',
  base: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  xxl: '3rem',
  xxxl: '4rem',
  ...layoutSpace,
};

export const font = 'var(--font-outfit)';

const fontSize = (base: string, desktop: string) => ({
  fontSize: base,
  '@media': { [wide]: { fontSize: desktop } },
});

export const type = styleVariants({
  wordmark: {
    ...fontSize('1.125rem', '1.375rem'),
    fontWeight: 600,
    letterSpacing: '-.025em',
    lineHeight: 1,
  },
  nav: { ...fontSize('.875rem', '1rem'), fontWeight: 500, lineHeight: 1.25 },
  name: {
    ...fontSize('clamp(3rem, 15vw, 6.5rem)', 'clamp(6.5rem, 10vw, 8.5rem)'),
    fontWeight: 580,
    letterSpacing: '-.038em',
    lineHeight: 1,
  },
  page: {
    ...fontSize('3.25rem', '4.5rem'),
    fontWeight: 600,
    letterSpacing: '-.045em',
    lineHeight: 1.08,
  },
  title: {
    ...fontSize('1.75rem', '2.5rem'),
    fontWeight: 630,
    letterSpacing: '-.02em',
    lineHeight: 1.4,
  },
  section: {
    ...fontSize('2.25rem', '2.75rem'),
    fontWeight: 570,
    letterSpacing: '-.03em',
    lineHeight: 1.1,
  },
  heading: {
    ...fontSize('1.3125rem', '1.5rem'),
    fontWeight: 570,
    letterSpacing: '-.01em',
    lineHeight: 1.4,
  },
  item: { fontSize: '1.125rem', fontWeight: 590, lineHeight: 1.6 },
  lead: {
    ...fontSize('1rem', '1.0625rem'),
    fontWeight: 420,
    letterSpacing: '.025em',
    lineHeight: 1.85,
  },
  body: { fontSize: '1rem', fontWeight: 420, letterSpacing: '.02em', lineHeight: 1.95 },
  label: { fontSize: '1rem', fontWeight: 540, lineHeight: 1.6 },
  small: { fontSize: '.875rem', fontWeight: 420, lineHeight: 1.7 },
  caption: { fontSize: '.8125rem', fontWeight: 500, letterSpacing: '.035em', lineHeight: 1.6 },
});
