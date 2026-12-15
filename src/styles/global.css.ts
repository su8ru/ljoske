import { globalStyle } from '@vanilla-extract/css';

import { colors, font, space } from './theme.css';

globalStyle('*, *::before, *::after', { boxSizing: 'border-box' });
globalStyle('html', {
  backgroundColor: colors.surface.primary,
  color: colors.text.primary,
  fontFamily: font,
  colorScheme: 'light',
  scrollPaddingBlock: space.lg,
});
globalStyle('html[data-theme="dark"]', { colorScheme: 'dark' });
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
globalStyle('a', { color: 'inherit', textDecoration: 'none' });
globalStyle('a[href], button:enabled', { cursor: 'pointer' });
globalStyle('a:hover', { color: colors.text.link, transition: 'color 160ms ease' });
globalStyle('button', {
  color: 'inherit',
  font: 'inherit',
  padding: 0,
  border: 0,
  background: 'none',
});
globalStyle('img', { display: 'block', maxWidth: '100%', height: 'auto' });
globalStyle('svg', { display: 'block', flexShrink: 0 });
globalStyle(':focus-visible', { outline: `3px solid ${colors.text.link}`, outlineOffset: '4px' });
globalStyle('::selection', { backgroundColor: colors.highlight.blue, color: colors.text.primary });
globalStyle('html:has(dialog[open])', { overflow: 'hidden' });
globalStyle('dialog', {
  background: colors.surface.primary,
  color: colors.text.primary,
  padding: 0,
  border: 0,
  margin: 'auto',
});
globalStyle('dialog::backdrop', {
  backgroundColor: `color-mix(in oklch, light-dark(${colors.text.primary}, ${colors.surface.primary}) 80%, transparent)`,
});
globalStyle('*, *::before, *::after', {
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      animation: 'none !important',
      transition: 'none !important',
    },
  },
});
