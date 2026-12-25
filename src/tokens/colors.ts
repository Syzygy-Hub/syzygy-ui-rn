import { colorTokens } from './colorTokens.generated';

export type ColorScheme = 'light' | 'dark';

/** Every colour token of one theme. The values come from `colorTokens.generated.ts`. */
export type ColorPalette = {
  -readonly [K in Exclude<keyof typeof colorTokens.light, 'overlayAlpha'>]: string;
};

/** Returns `hex` (`#RRGGBB`) as an `rgba()` string with the given opacity. */
export const withAlpha = (hex: string, alpha: number): string => {
  const value = parseInt(hex.slice(1, 7), 16);
  // eslint-disable-next-line no-bitwise
  return `rgba(${(value >> 16) & 255},${(value >> 8) & 255},${value & 255},${alpha})`;
};

const palette = (scheme: ColorScheme): ColorPalette => {
  const { overlayAlpha, ...tokens } = colorTokens[scheme];
  return {
    ...tokens,
    overlay: withAlpha(tokens.overlay, overlayAlpha),
    scrim: withAlpha(tokens.scrim, overlayAlpha),
  };
};

export const lightColors: ColorPalette = palette('light');

export const darkColors: ColorPalette = palette('dark');

export const colors: Record<ColorScheme, ColorPalette> = {
  light: lightColors,
  dark: darkColors,
};

export const getColors = (scheme: ColorScheme | 'unspecified' | null | undefined): ColorPalette =>
  colors[scheme === 'dark' ? 'dark' : 'light'];
