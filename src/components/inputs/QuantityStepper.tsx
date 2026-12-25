import React from 'react';
import { StyleProp, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import { MIN_TOUCH, useTheme } from '../../utils/platform';

export interface QuantityStepperProps {
  value: number;
  onValueChange: (value: number) => void;
  minimumValue?: number;
  maximumValue?: number;
  step?: number;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

export const QuantityStepper: React.FC<QuantityStepperProps> = ({
  value,
  onValueChange,
  minimumValue = 0,
  maximumValue = 99,
  step = 1,
  style,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const strings = useSyzygyStrings();
  const atMin = value <= minimumValue;
  const atMax = value >= maximumValue;

  return (
    <View
      style={[
        styles.container,
        {
          borderRadius: theme.radius.md,
          borderColor: theme.colors.border,
        },
        style,
      ]}
    >
      <TouchableOpacity
        onPress={() => onValueChange(Math.max(minimumValue, value - step))}
        disabled={atMin}
        accessibilityRole="button"
        accessibilityLabel={strings.decrease}
        accessibilityState={{ disabled: atMin }}
        style={[styles.button, { paddingHorizontal: theme.spacing.xs }]}
      >
        <Text
          style={[
            styles.stepperGlyph,
            {
              fontWeight: theme.typography.display.fontWeight,
              color: atMin ? theme.colors.textTertiary : theme.colors.primary,
            },
          ]}
        >
          {'−'}
        </Text>
      </TouchableOpacity>
      <Text
        accessibilityLabel={strings.quantity(value)}
        accessibilityLiveRegion="polite"
        style={[
          styles.valueText,
          {
            fontSize: theme.typography.callout.fontSize,
            color: theme.colors.textPrimary,
          },
        ]}
      >
        {value}
      </Text>
      <TouchableOpacity
        onPress={() => onValueChange(Math.min(maximumValue, value + step))}
        disabled={atMax}
        accessibilityRole="button"
        accessibilityLabel={strings.increase}
        accessibilityState={{ disabled: atMax }}
        style={[styles.button, { paddingHorizontal: theme.spacing.xs }]}
      >
        <Text
          style={[
            styles.stepperGlyph,
            {
              fontWeight: theme.typography.display.fontWeight,
              color: atMax ? theme.colors.textTertiary : theme.colors.primary,
            },
          ]}
        >
          {'+'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  button: {
    minWidth: MIN_TOUCH,
    minHeight: MIN_TOUCH,
    alignItems: 'center',
    justifyContent: 'center',
  },
  valueText: {
    minWidth: 24,
    textAlign: 'center',
  },
  stepperGlyph: {},
});
