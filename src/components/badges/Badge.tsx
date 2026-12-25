import React from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { SyzygyTheme } from '../../theme';
import { useTheme } from '../../utils/platform';

export type BadgeVariant = 'primary' | 'success' | 'warning' | 'error';

export interface BadgeProps {
  text: string;
  variant?: BadgeVariant;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  theme?: SyzygyTheme;
}

export const Badge: React.FC<BadgeProps> = ({
  text,
  variant = 'primary',
  style,
  accessibilityLabel,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);

  const backgroundColor =
    variant === 'primary'
      ? theme.colors.primary
      : variant === 'success'
        ? theme.colors.success
        : variant === 'warning'
          ? theme.colors.warning
          : theme.colors.error;

  const textColor =
    variant === 'primary'
      ? theme.colors.onPrimary
      : variant === 'success'
        ? theme.colors.onSuccess
        : variant === 'warning'
          ? theme.colors.onWarning
          : theme.colors.onError;

  return (
    <View
      style={[
        styles.container,
        {
          paddingHorizontal: theme.spacing.sm,
          paddingVertical: theme.spacing.xs,
          borderRadius: theme.radius.full,
          backgroundColor,
        },
        style,
      ]}
      accessible
      accessibilityRole="text"
      accessibilityLabel={accessibilityLabel ?? text}
    >
      <Text
        style={[
          theme.typography.caption,
          {
            fontWeight: theme.typography.headline.fontWeight,
            color: textColor,
          },
        ]}
      >
        {text}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignSelf: 'flex-start',
  },
});
