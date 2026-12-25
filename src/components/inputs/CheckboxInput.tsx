import React from 'react';
import { StyleProp, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';

import { SyzygyTheme } from '../../theme';
import { MIN_TOUCH, useTheme } from '../../utils/platform';

export interface CheckboxInputProps {
  label: string;
  checked: boolean;
  onValueChange: (checked: boolean) => void;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  theme?: SyzygyTheme;
}

export const CheckboxInput: React.FC<CheckboxInputProps> = ({
  label,
  checked,
  onValueChange,
  style,
  accessibilityLabel,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);

  const boxStyle = {
    borderRadius: theme.radius.sm,
    backgroundColor: checked ? theme.colors.primary : ('transparent' as const),
    borderColor: checked ? theme.colors.primary : theme.colors.border,
  };

  return (
    <TouchableOpacity
      onPress={() => onValueChange(!checked)}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      accessibilityLabel={accessibilityLabel ?? label}
      style={[styles.container, style]}
    >
      <View style={[styles.box, boxStyle]}>
        {checked ? (
          <Text allowFontScaling={false} style={{ color: theme.colors.onPrimary }}>
            {'✓'}
          </Text>
        ) : null}
      </View>
      <Text
        style={[
          theme.typography.callout,
          styles.label,
          { marginLeft: theme.spacing.sm, color: theme.colors.textPrimary },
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
    flexDirection: 'row',
    alignItems: 'center',
  },
  box: {
    width: 22,
    height: 22,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    flexShrink: 1,
  },
});
