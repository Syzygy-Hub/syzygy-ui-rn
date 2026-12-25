import React, { useEffect, useRef } from 'react';
import { StyleProp, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';

import { SyzygyTheme } from '../../theme';
import { MIN_TOUCH, useTheme } from '../../utils/platform';

export interface SnackbarProps {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  isVisible: boolean;
  onDismiss: () => void;
  duration?: number;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

export const Snackbar: React.FC<SnackbarProps> = ({
  message,
  actionLabel,
  onAction,
  isVisible,
  onDismiss,
  duration = 3000,
  style,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);

  // Read through a ref so that a new callback identity does not restart the timer.
  const dismiss = useRef(onDismiss);
  dismiss.current = onDismiss;

  useEffect(() => {
    if (!isVisible) {
      return undefined;
    }
    const timer = setTimeout(() => dismiss.current(), duration);
    return () => clearTimeout(timer);
  }, [isVisible, duration]);

  if (!isVisible) {
    return null;
  }

  return (
    <View
      style={[
        styles.container,
        {
          borderRadius: theme.radius.md,
          paddingHorizontal: theme.spacing.md,
          paddingVertical: theme.spacing.sm,
          backgroundColor: theme.colors.textPrimary,
        },
        style,
      ]}
    >
      <Text
        accessibilityRole="alert"
        accessibilityLiveRegion="polite"
        style={[
          styles.message,
          {
            fontSize: theme.typography.footnote.fontSize,
            color: theme.colors.textInverse,
          },
        ]}
      >
        {message}
      </Text>
      {actionLabel ? (
        <TouchableOpacity
          onPress={onAction}
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          style={styles.actionButton}
        >
          <Text
            style={[
              styles.action,
              {
                fontSize: theme.typography.footnote.fontSize,
                fontWeight: theme.typography.headline.fontWeight,
                marginLeft: theme.spacing.md,
                // Readable on the inverse background in light and dark.
                color: theme.colors.primaryMuted,
              },
            ]}
          >
            {actionLabel}
          </Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: MIN_TOUCH,
  },
  message: {
    flexShrink: 1,
  },
  action: {},
  actionButton: {
    minHeight: MIN_TOUCH,
    minWidth: MIN_TOUCH,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
});
