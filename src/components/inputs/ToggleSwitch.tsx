import React from 'react';
import { Platform, StyleProp, StyleSheet, Switch, Text, View, ViewStyle } from 'react-native';

import { SyzygyTheme } from '../../theme';
import { MIN_TOUCH, useTheme } from '../../utils/platform';

export interface ToggleSwitchProps {
  label: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  theme?: SyzygyTheme;
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  label,
  value,
  onValueChange,
  style,
  accessibilityLabel,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  // Android would use its own accent colour; the iOS thumb is always white.
  const androidThumb = value ? theme.colors.onPrimary : theme.colors.textSecondary;

  return (
    <View style={[styles.container, { paddingVertical: theme.spacing.xs }, style]}>
      {/* The switch carries the label, so the visible text is not read a second time. */}
      <Text
        accessibilityElementsHidden
        importantForAccessibility="no"
        style={[theme.typography.callout, styles.label, { color: theme.colors.textPrimary }]}
      >
        {label}
      </Text>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: theme.colors.disabled, true: theme.colors.primary }}
        thumbColor={Platform.OS === 'android' ? androidThumb : undefined}
        accessibilityLabel={accessibilityLabel ?? label}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    minHeight: MIN_TOUCH,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    flexShrink: 1,
  },
});
