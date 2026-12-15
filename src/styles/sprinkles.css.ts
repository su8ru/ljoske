import { createSprinkles, defineProperties } from '@vanilla-extract/sprinkles';

import { colors, space, wide } from './theme.css';

const spacing = defineProperties({
  conditions: { base: {}, wide: { '@media': wide } },
  defaultCondition: 'base',
  properties: {
    gap: space,
    columnGap: space,
    rowGap: space,
    marginBlockStart: space,
    marginBlockEnd: space,
    paddingBlock: space,
    paddingInline: space,
    paddingBlockStart: space,
    paddingBlockEnd: space,
  },
});

const palette = defineProperties({
  properties: {
    color: {
      'text.primary': colors.ink,
      'text.secondary': colors.muted,
      'text.link': colors.link,
      'brand.blue': colors.primary,
    },
    backgroundColor: {
      'surface.primary': colors.canvas,
      'surface.secondary': colors.rule,
      'highlight.teal': colors.accent,
    },
    borderColor: { 'surface.secondary': colors.rule },
  },
});

export const sprinkles = createSprinkles(spacing, palette);
