import { colorTokens } from '../tokens/colorTokens.generated';

export interface SyzygyElevationLevel {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
}
export interface SyzygyElevation {
  none: SyzygyElevationLevel;
  sm: SyzygyElevationLevel;
  md: SyzygyElevationLevel;
  lg: SyzygyElevationLevel;
}
export const defaultElevation: SyzygyElevation = {
  none: {
    shadowColor: colorTokens.light.overlay,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: colorTokens.light.overlay,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: colorTokens.light.overlay,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: colorTokens.light.overlay,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 8,
  },
};
