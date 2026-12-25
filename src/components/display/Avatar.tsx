import React from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { SyzygyTheme } from '../../theme';
import { useTheme } from '../../utils/platform';

export type AvatarSize = 'small' | 'medium' | 'large';

const DIMENSIONS: Record<AvatarSize, number> = {
  small: 32,
  medium: 44,
  large: 64,
};

export interface AvatarProps {
  initials: string;
  size?: AvatarSize;
  /** The person's name. Default: the initials. */
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

/** A circular avatar showing a fallback initials label. */
export const Avatar: React.FC<AvatarProps> = ({
  initials,
  size = 'medium',
  accessibilityLabel,
  style,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const dimension = DIMENSIONS[size];

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel ?? initials}
      style={[
        styles.container,
        {
          width: dimension,
          height: dimension,
          borderRadius: dimension / 2,
          backgroundColor: theme.colors.primary,
        },
        style,
      ]}
    >
      <Text
        maxFontSizeMultiplier={1.5}
        style={[
          styles.initials,
          {
            fontSize: theme.typography.footnote.fontSize,
            fontWeight: theme.typography.headline.fontWeight,
            color: theme.colors.onPrimary,
          },
        ]}
      >
        {initials}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {},
});
