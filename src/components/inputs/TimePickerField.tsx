import React from 'react';
import { StyleProp, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import { MIN_TOUCH, useTheme } from '../../utils/platform';

export interface TimePickerFieldProps {
  label: string;
  time: Date | null;
  /** @deprecated Never called: your picker, opened from `onPress`, supplies the time. */
  onTimeChange?: (time: Date) => void;
  /** Set while your picker is showing. */
  isOpen?: boolean;
  onPress?: () => void;
  formatTime?: (time: Date) => string;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  theme?: SyzygyTheme;
}

export const TimePickerField: React.FC<TimePickerFieldProps> = ({
  label,
  time,
  isOpen = false,
  onPress,
  formatTime = (t) => t.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  style,
  accessibilityLabel,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const strings = useSyzygyStrings();

  return (
    <View style={style}>
      <Text
        style={[
          styles.label,
          {
            fontSize: theme.typography.footnote.fontSize,
            marginBottom: theme.spacing.xs,
            color: theme.colors.textSecondary,
          },
        ]}
      >
        {label}
      </Text>
      <TouchableOpacity
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityState={{ expanded: isOpen }}
        accessibilityValue={{ text: time ? formatTime(time) : strings.selectTime }}
        style={[
          styles.trigger,
          {
            borderRadius: theme.radius.md,
            paddingHorizontal: theme.spacing.md,
            backgroundColor: theme.colors.surface,
            borderColor: isOpen ? theme.colors.focus : theme.colors.border,
          },
        ]}
      >
        <Text
          style={{
            color: time ? theme.colors.textPrimary : theme.colors.textSecondary,
            fontSize: theme.typography.callout.fontSize,
          }}
        >
          {time ? formatTime(time) : strings.selectTime}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  label: {},
  trigger: {
    minHeight: MIN_TOUCH,
    borderWidth: 1,
    justifyContent: 'center',
  },
});
