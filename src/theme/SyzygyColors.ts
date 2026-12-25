import { ColorPalette, withAlpha } from '../tokens/colors';
import { colorTokens } from '../tokens/colorTokens.generated';

export interface SyzygyColors extends ColorPalette {
  /** Opacity applied to `scrim` behind dialogs, sheets and menus. */
  overlayAlpha: number;
}

export const defaultColors: SyzygyColors = { ...colorTokens.light };

export const darkThemeColors: SyzygyColors = { ...colorTokens.dark };

export const highContrastColors: SyzygyColors = { ...colorTokens.highContrast };

/** The translucent backdrop colour for dialogs, sheets and menus. */
export const scrimColor = (colors: SyzygyColors): string =>
  withAlpha(colors.scrim, colors.overlayAlpha);
