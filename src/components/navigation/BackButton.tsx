import React from 'react';
import { StyleProp, StyleSheet, Text, TouchableOpacity, ViewStyle } from 'react-native';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import { MIN_TOUCH, useTheme } from '../../utils/platform';
import { TrackingProps, withTracking } from '../../utils/tracking';

export interface BackButtonProps extends TrackingProps {
  onPress: () => void;
  label?: string;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  theme?: SyzygyTheme;
}

export const BackButton: React.FC<BackButtonProps> = ({
  onPress,
  label: labelProp,
  style,
  accessibilityLabel,
  theme: themeProp,
  trackingName,
  logger,
  analytics,
}) => {
  const theme = useTheme(themeProp);
  const strings = useSyzygyStrings();
  const label = labelProp ?? strings.back;

  return (
    <TouchableOpacity
      onPress={withTracking(onPress, { trackingName, logger, analytics })}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      style={[
        styles.container,
        {
          paddingHorizontal: theme.spacing.sm,
          borderRadius: theme.radius.sm,
        },
        style,
      ]}
    >
      <Text
        style={[
          styles.arrow,
          {
            fontSize: theme.typography.title.fontSize,
            fontWeight: theme.typography.display.fontWeight,
            marginRight: theme.spacing.xs,
            color: theme.colors.primary,
          },
        ]}
      >
        {'‹'}
      </Text>
      <Text
        style={[
          styles.label,
          {
            fontSize: theme.typography.callout.fontSize,
            color: theme.colors.primary,
          },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    minHeight: MIN_TOUCH,
    minWidth: MIN_TOUCH,
    flexDirection: 'row',
    alignItems: 'center',
  },
  arrow: {},
  label: {},
});
