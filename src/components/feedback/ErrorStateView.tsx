import React from 'react';
import { StyleProp, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import { MIN_TOUCH, useTheme } from '../../utils/platform';

export interface ErrorStateViewProps {
  title: string;
  subtitle?: string;
  retryLabel?: string;
  onRetryPress: () => void;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

export const ErrorStateView: React.FC<ErrorStateViewProps> = (props) => (
  <ErrorStateLayout {...props} />
);

/** The layout of `ErrorStateView`; without `onRetryPress` there is no button. Not exported. */
export const ErrorStateLayout: React.FC<
  Omit<ErrorStateViewProps, 'onRetryPress'> & { onRetryPress?: () => void }
> = ({ title, subtitle, retryLabel, onRetryPress, style, theme: themeProp }) => {
  const theme = useTheme(themeProp);
  const strings = useSyzygyStrings();
  const retryText = retryLabel ?? strings.retry;

  return (
    <View style={[styles.container, { padding: theme.spacing.xl }, style]}>
      <Text
        accessibilityElementsHidden
        importantForAccessibility="no"
        style={[styles.icon, { color: theme.colors.destructive }]}
      >
        {'⚠'}
      </Text>
      <Text
        accessibilityRole="header"
        style={[
          styles.title,
          {
            fontSize: theme.typography.body.fontSize,
            fontWeight: theme.typography.headline.fontWeight,
            marginTop: theme.spacing.sm,
            color: theme.colors.textPrimary,
          },
        ]}
      >
        {title}
      </Text>
      {subtitle ? (
        <Text
          style={[
            styles.subtitle,
            {
              fontSize: theme.typography.footnote.fontSize,
              marginTop: theme.spacing.xs,
              color: theme.colors.textSecondary,
            },
          ]}
        >
          {subtitle}
        </Text>
      ) : null}
      {onRetryPress ? (
        <TouchableOpacity
          onPress={onRetryPress}
          accessibilityRole="button"
          accessibilityLabel={retryText}
          style={[
            styles.cta,
            {
              paddingHorizontal: theme.spacing.lg,
              borderRadius: theme.radius.md,
              marginTop: theme.spacing.md,
              backgroundColor: theme.colors.primary,
            },
          ]}
        >
          <Text
            style={{
              fontWeight: theme.typography.headline.fontWeight,
              color: theme.colors.onPrimary,
            }}
          >
            {retryText}
          </Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 40,
  },
  title: {
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
  },
  cta: {
    minHeight: MIN_TOUCH,
    justifyContent: 'center',
  },
});
