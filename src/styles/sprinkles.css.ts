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
      'text.primary': colors.text.primary,
      'text.secondary': colors.text.secondary,
      'text.link': colors.text.link,
      'brand.blue': colors.brand.blue,
    },
    backgroundColor: {
      'surface.primary': colors.surface.primary,
      'surface.secondary': colors.surface.secondary,
      'highlight.teal': colors.highlight.teal,
    },
    borderColor: { 'surface.secondary': colors.surface.secondary },
  },
});

export const sprinkles = createSprinkles(spacing, palette);
