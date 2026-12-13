import { createGlobalTheme, styleVariants } from '@vanilla-extract/css';

const palette = (hue: number) => (lightness: number, chroma: number) =>
  `oklch(${lightness}% ${chroma} ${hue})`;

const primary = palette(240);
const accent = palette(195);

export const colors = createGlobalTheme(':root', {
  primary: primary(68, 0.085),
  ink: primary(34, 0.058),
  muted: primary(50, 0.052),
  link: primary(47, 0.1),
  rule: primary(90, 0.022),
  canvas: primary(98, 0.005),
  highlight: primary(78, 0.04),
  accent: accent(78, 0.078),
  accentInk: accent(46, 0.08),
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
  section: 'clamp(4.5rem, 9vw, 8rem)',
  gutter: 'clamp(1.25rem, 5vw, 4rem)',
};

export const wide = '(min-width: 46rem)';

export const font = '"Outfit Variable", "Noto Sans JP Variable", "Hiragino Sans", sans-serif';

export const type = styleVariants({
  wordmark: {
    fontSize: 'clamp(1.1rem, 2vw, 1.5rem)',
    fontWeight: 600,
    letterSpacing: '-.025em',
    lineHeight: 1,
  },
  nav: { fontSize: 'clamp(.875rem, 1.6vw, 1.0625rem)', fontWeight: 500, lineHeight: 1.25 },
  name: {
    fontSize: 'clamp(3rem, 15vw, 6.5rem)',
    fontWeight: 580,
    letterSpacing: '-.038em',
    lineHeight: 1,
    '@media': { [wide]: { fontSize: 'clamp(5rem, 10vw, 8.5rem)' } },
  },
  page: {
    fontSize: 'clamp(3.25rem, 7vw, 5.5rem)',
    fontWeight: 600,
    letterSpacing: '-.045em',
    lineHeight: 1.08,
  },
  title: {
    fontSize: 'clamp(1.75rem, 4vw, 3rem)',
    fontWeight: 630,
    letterSpacing: '-.02em',
    lineHeight: 1.4,
  },
  section: {
    fontSize: 'clamp(2.25rem, 4vw, 3.25rem)',
    fontWeight: 570,
    letterSpacing: '-.03em',
    lineHeight: 1.1,
  },
  heading: {
    fontSize: 'clamp(1.3125rem, 2.4vw, 1.75rem)',
    fontWeight: 570,
    letterSpacing: '-.01em',
    lineHeight: 1.4,
  },
  item: { fontSize: '1.125rem', fontWeight: 590, lineHeight: 1.6 },
  lead: {
    fontSize: 'clamp(1rem, 1.75vw, 1.1875rem)',
    fontWeight: 420,
    letterSpacing: '.025em',
    lineHeight: 1.85,
  },
  body: { fontSize: '1rem', fontWeight: 420, letterSpacing: '.02em', lineHeight: 1.95 },
  label: { fontSize: '1rem', fontWeight: 540, lineHeight: 1.6 },
  small: { fontSize: '.875rem', fontWeight: 420, lineHeight: 1.7 },
  caption: { fontSize: '.8125rem', fontWeight: 500, letterSpacing: '.035em', lineHeight: 1.6 },
});
