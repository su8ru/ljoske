import { globalStyle } from '@vanilla-extract/css';

import { colors, font, space } from './theme.css';

globalStyle('*, *::before, *::after', { boxSizing: 'border-box' });
globalStyle('html', {
  backgroundColor: colors.canvas,
  color: colors.ink,
  fontFamily: font,
  colorScheme: 'light',
  scrollPaddingBlock: space.lg,
});
globalStyle('body', {
  minHeight: '100svh',
  display: 'flex',
  flexDirection: 'column',
  overflowWrap: 'anywhere',
  lineHeight: 1.7,
});
globalStyle('body, h1, h2, h3, h4, h5, h6, p, figure, blockquote, pre, ul, ol, dl, dd', {
  margin: 0,
});
globalStyle('ul, ol', { padding: 0, listStyle: 'none' });
globalStyle('a', { color: 'inherit', textDecoration: 'none', transition: 'color 160ms ease' });
globalStyle('a[href], button:enabled', { cursor: 'pointer' });
globalStyle('a:hover', { color: colors.link });
globalStyle('button', {
  color: 'inherit',
  font: 'inherit',
  padding: 0,
  border: 0,
  background: 'none',
});
globalStyle('img', { display: 'block', maxWidth: '100%', height: 'auto' });
globalStyle('svg', { display: 'block', flexShrink: 0 });
globalStyle(':focus-visible', { outline: `3px solid ${colors.link}`, outlineOffset: '4px' });
globalStyle('::selection', { backgroundColor: colors.highlight, color: colors.ink });
globalStyle('html:has(dialog[open])', { overflow: 'hidden' });
globalStyle('dialog', {
  background: colors.canvas,
  color: colors.ink,
  padding: 0,
  border: 0,
  margin: 'auto',
});
globalStyle('dialog::backdrop', {
  backgroundColor: `color-mix(in oklch, ${colors.ink} 80%, transparent)`,
});
globalStyle('*, *::before, *::after', {
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      animation: 'none !important',
      transition: 'none !important',
    },
  },
});
