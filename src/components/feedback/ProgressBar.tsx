import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

import { SyzygyTheme } from '../../theme';
import { useTheme } from '../../utils/platform';

export interface ProgressBarProps {
  progress: number;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

const HEIGHT = 8;

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  accessibilityLabel,
  style,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const clamped = Math.min(1, Math.max(0, progress || 0));

  return (
    <View
      style={[
        styles.track,
        {
          borderRadius: theme.radius.full,
          backgroundColor: theme.colors.border,
        },
        style,
      ]}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}
    >
      <View
        style={[
          styles.fill,
          {
            width: `${clamped * 100}%`,
            borderRadius: theme.radius.full,
            backgroundColor: theme.colors.primary,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  track: {
    height: HEIGHT,
    overflow: 'hidden',
    width: '100%',
  },
  fill: {
    height: HEIGHT,
  },
});
