import { colorTokens } from './colorTokens.generated';

/**
 * Cross-platform elevation levels. React Native has no single unified
 * elevation API — Android uses the `elevation` style prop while iOS uses
 * `shadow*` props — so each level is expressed as one style object carrying
 * both, spread directly onto a `View`'s style.
 */
export const elevation = {
  none: {
    elevation: 0,
    shadowColor: colorTokens.light.overlay,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
  },
  sm: {
    elevation: 2,
    shadowColor: colorTokens.light.overlay,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  md: {
    elevation: 4,
    shadowColor: colorTokens.light.overlay,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  lg: {
    elevation: 8,
    shadowColor: colorTokens.light.overlay,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
} as const;

export type ElevationToken = keyof typeof elevation;
