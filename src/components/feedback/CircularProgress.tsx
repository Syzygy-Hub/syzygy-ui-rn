import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

import { SyzygyTheme } from '../../theme';
import { useReduceMotion, useTheme } from '../../utils/platform';

export interface CircularProgressProps {
  /** 0 to 1. Omit for a spinner. */
  progress?: number;
  size?: number;
  strokeWidth?: number;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

export const CircularProgress: React.FC<CircularProgressProps> = ({
  progress,
  size = 40,
  strokeWidth = 4,
  accessibilityLabel,
  style,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const reduceMotion = useReduceMotion();
  const spin = useRef(new Animated.Value(0)).current;
  const isIndeterminate = progress == null;

  useEffect(() => {
    if (!isIndeterminate || reduceMotion) {
      return undefined;
    }
    const loop = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 900,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [isIndeterminate, reduceMotion, spin]);

  const clamped = Math.max(0, Math.min(1, progress || 0));
  const degrees = clamped * 360;
  const half = size / 2;
  const circle = { width: size, height: size, borderRadius: half, borderWidth: strokeWidth };

  // Each side of the ring is a window onto a rotating half-ring: the right side shows the
  // first 180 degrees clockwise from the top, the left side the rest.
  const side = (name: 'right' | 'left', rotation: number) => {
    const isRight = name === 'right';
    const clipOffset = { left: isRight ? half : 0 };
    const rotorOffset = { left: isRight ? -half : 0 };
    const halfOffset = { left: isRight ? 0 : half };
    const ringOffset = { left: isRight ? 0 : -half };
    return (
      <View style={[styles.clip, { width: half, height: size }, clipOffset]} pointerEvents="none">
        <View
          testID={`syzygy-progress-${name}`}
          style={[
            styles.absolute,
            {
              width: size,
              height: size,
              transform: [{ rotate: `${rotation}deg` }],
            },
            rotorOffset,
          ]}
        >
          <View style={[styles.clip, { width: half, height: size }, halfOffset]}>
            <View
              style={[styles.absolute, circle, ringOffset, { borderColor: theme.colors.primary }]}
            />
          </View>
        </View>
      </View>
    );
  };

  return (
    <View
      style={[{ width: size, height: size }, style]}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ busy: isIndeterminate }}
      accessibilityValue={
        isIndeterminate ? undefined : { min: 0, max: 100, now: Math.round(clamped * 100) }
      }
    >
      <View style={[styles.absolute, circle, { borderColor: theme.colors.surfaceTertiary }]} />
      {isIndeterminate ? (
        <Animated.View
          style={[
            styles.absolute,
            circle,
            styles.arc,
            {
              borderTopColor: theme.colors.primary,
              transform: [
                {
                  rotate: spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }),
                },
              ],
            },
          ]}
        />
      ) : (
        <>
          {clamped > 0 ? side('right', Math.min(degrees, 180)) : null}
          {degrees > 180 ? side('left', degrees - 180) : null}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  absolute: {
    position: 'absolute',
  },
  clip: {
    position: 'absolute',
    overflow: 'hidden',
  },
  arc: {
    borderColor: 'transparent',
  },
});
