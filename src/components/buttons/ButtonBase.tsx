import React from 'react';
import {
  ActivityIndicator,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';

import { SyzygyTheme } from '../../theme';
import { MIN_TOUCH } from '../../utils/platform';
import { TrackingProps, withTracking } from '../../utils/tracking';

export interface ButtonBaseProps extends TrackingProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  theme?: SyzygyTheme;
}

interface Props extends ButtonBaseProps {
  theme: SyzygyTheme;
  background: string;
  foreground: string;
  borderColor?: string;
}

/** Shared layout and states of the text buttons. Not exported from the package. */
export const ButtonBase: React.FC<Props> = ({
  title,
  onPress,
  disabled = false,
  loading = false,
  style,
  accessibilityLabel,
  theme,
  background,
  foreground,
  borderColor,
  trackingName,
  logger,
  analytics,
}) => {
  const inactive = disabled || loading;
  // A disabled button is dimmed but its label stays readable.
  const backgroundColor =
    disabled && background !== 'transparent' ? theme.colors.surfaceTertiary : background;

  return (
    <TouchableOpacity
      onPress={withTracking(onPress, { trackingName, logger, analytics })}
      disabled={inactive}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityState={{ disabled: inactive, busy: loading }}
      style={[
        styles.base,
        {
          paddingHorizontal: theme.spacing.md,
          paddingVertical: theme.spacing.sm,
          borderRadius: theme.radius.md,
          backgroundColor,
        },
        borderColor ? [styles.bordered, { borderColor }] : null,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={disabled ? theme.colors.textTertiary : foreground} />
      ) : (
        <Text
          style={[
            theme.typography.callout,
            styles.label,
            {
              fontWeight: theme.typography.headline.fontWeight,
              color: disabled ? theme.colors.textTertiary : foreground,
            },
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    minHeight: MIN_TOUCH,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bordered: {
    borderWidth: 1,
  },
  label: {
    textAlign: 'center',
  },
});
