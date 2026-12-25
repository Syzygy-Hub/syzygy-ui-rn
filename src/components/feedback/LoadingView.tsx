import React from 'react';
import { ActivityIndicator, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import { useTheme } from '../../utils/platform';

export interface LoadingViewProps {
  message?: string;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  theme?: SyzygyTheme;
}

export const LoadingView: React.FC<LoadingViewProps> = ({
  message,
  style,
  accessibilityLabel,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const strings = useSyzygyStrings();

  return (
    <View
      style={[styles.container, { padding: theme.spacing.lg }, style]}
      accessible
      accessibilityRole="progressbar"
      accessibilityState={{ busy: true }}
      accessibilityLabel={accessibilityLabel ?? message ?? strings.loading}
    >
      <ActivityIndicator size="large" color={theme.colors.primary} />
      {message ? (
        <Text
          style={[
            styles.message,
            {
              marginTop: theme.spacing.sm,
              fontSize: theme.typography.footnote.fontSize,
              color: theme.colors.textSecondary,
            },
          ]}
        >
          {message}
        </Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
  },
});
