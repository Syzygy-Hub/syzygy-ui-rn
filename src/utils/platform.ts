import { useEffect, useState } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';

import { SyzygyTheme } from '../theme/SyzygyTheme';
import { useSyzygyTheme } from '../theme/SyzygyThemeProvider';

/** Smallest touch target: 44pt on iOS, 48dp elsewhere. */
export const MIN_TOUCH = Platform.OS === 'ios' ? 44 : 48;

/** The `theme` prop when given, otherwise the provided or system theme. */
export const useTheme = (override?: SyzygyTheme): SyzygyTheme => {
  const { theme } = useSyzygyTheme();
  return override ?? theme;
};

/** True while the system "reduce motion" setting is on. Updates live. */
export const useReduceMotion = (): boolean => {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled?.()?.then((enabled) => {
      if (mounted && enabled) setReduceMotion(true);
    });
    const subscription = AccessibilityInfo.addEventListener?.(
      'reduceMotionChanged',
      setReduceMotion,
    );
    return () => {
      mounted = false;
      subscription?.remove();
    };
  }, []);

  return reduceMotion;
};
