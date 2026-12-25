import React, { useEffect, useRef } from 'react';
import { Animated, StyleProp, ViewStyle } from 'react-native';

import { SyzygyTheme } from '../../theme';
import { useReduceMotion, useTheme } from '../../utils/platform';

export type SkeletonShape = 'rectangle' | 'circle';

export interface SkeletonViewProps {
  shape?: SkeletonShape;
  width?: number | `${number}%`;
  height?: number;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

export const SkeletonView: React.FC<SkeletonViewProps> = ({
  shape = 'rectangle',
  width = '100%',
  height = 16,
  borderRadius,
  style,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const reduceMotion = useReduceMotion();
  const opacity = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    if (reduceMotion) {
      opacity.setValue(1);
      return undefined;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.5, duration: 700, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [opacity, reduceMotion]);

  const resolvedRadius = shape === 'circle' ? height / 2 : (borderRadius ?? theme.radius.sm);

  return (
    <Animated.View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        {
          width: shape === 'circle' ? height : width,
          height,
          borderRadius: resolvedRadius,
          backgroundColor: theme.colors.surfaceTertiary,
          opacity,
        },
        style,
      ]}
    />
  );
};
