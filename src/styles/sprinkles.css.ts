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
      primary: colors.primary,
      ink: colors.ink,
      muted: colors.muted,
      link: colors.link,
      accentInk: colors.accentInk,
    },
    backgroundColor: { canvas: colors.canvas, primary: colors.primary, accent: colors.accent },
    borderColor: { rule: colors.rule },
  },
});

export const sprinkles = createSprinkles(spacing, palette);
