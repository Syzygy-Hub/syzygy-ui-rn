import React from 'react';
import { StyleProp, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';

import { SyzygyTheme } from '../../theme';
import { MIN_TOUCH, useTheme } from '../../utils/platform';
import { TrackingProps, withTracking } from '../../utils/tracking';

export interface IconButtonProps extends TrackingProps {
  icon: React.ReactNode;
  onPress: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel: string;
  theme?: SyzygyTheme;
}

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  onPress,
  disabled = false,
  style,
  accessibilityLabel,
  theme: themeProp,
  trackingName,
  logger,
  analytics,
}) => {
  const theme = useTheme(themeProp);

  return (
    <TouchableOpacity
      onPress={withTracking(onPress, { trackingName, logger, analytics })}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      style={[
        styles.base,
        {
          borderRadius: theme.radius.full,
          padding: theme.spacing.xs,
          backgroundColor: theme.colors.surfaceTertiary,
        },
        disabled ? styles.disabled : null,
        style,
      ]}
    >
      {icon}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    width: MIN_TOUCH,
    height: MIN_TOUCH,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
});
