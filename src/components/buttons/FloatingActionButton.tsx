import React from 'react';
import { StyleProp, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import { useTheme } from '../../utils/platform';
import { TrackingProps, withTracking } from '../../utils/tracking';

export interface FloatingActionButtonProps extends TrackingProps {
  icon: React.ReactNode;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  theme?: SyzygyTheme;
}

/**
 * A circular elevated primary action button.
 */
export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  icon,
  onPress,
  style,
  accessibilityLabel,
  theme: themeProp,
  trackingName,
  logger,
  analytics,
}) => {
  const theme = useTheme(themeProp);
  const strings = useSyzygyStrings();

  return (
    <TouchableOpacity
      onPress={withTracking(onPress, { trackingName, logger, analytics })}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? strings.action}
      style={[
        styles.base,
        { ...theme.elevation.lg },
        { backgroundColor: theme.colors.primary },
        style,
      ]}
    >
      {icon}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
