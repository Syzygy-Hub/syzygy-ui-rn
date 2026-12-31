import React from 'react';
import { StyleProp, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';
import {
  createSyzygyTimestamp,
  DateFormatting,
  SyzygyDateStyle,
  SyzygyTimestamp,
} from 'syzygy-foundation-rn';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import { SyzygyDateFormatter } from '../../utils/dateFormatter';
import { MIN_TOUCH, useTheme } from '../../utils/platform';

export interface DatePickerFieldProps {
  label: string;
  date: Date | null;
  /** @deprecated Never called: your picker, opened from `onPress`, supplies the date. */
  onDateChange?: (date: Date) => void;
  /** Set while your picker is showing. */
  isOpen?: boolean;
  onPress?: () => void;
  formatDate?: (date: Date) => string;
  /** Shows the date through this formatter. `formatDate` wins over it. */
  formatter?: DateFormatting;
  /** The style used with `formatter`, or with `SyzygyDateFormatter` when none is given. */
  dateStyle?: SyzygyDateStyle;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  theme?: SyzygyTheme;
}

export const DatePickerField: React.FC<DatePickerFieldProps> = ({
  label,
  date,
  isOpen = false,
  onPress,
  formatDate: formatDateProp,
  formatter,
  dateStyle,
  style,
  accessibilityLabel,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const strings = useSyzygyStrings();
  const formatDate = (d: Date): string => {
    if (formatDateProp) return formatDateProp(d);
    if (!formatter && !dateStyle) return d.toLocaleDateString();
    return (formatter ?? new SyzygyDateFormatter({ strings })).format(
      createSyzygyTimestamp(d.getTime()),
      dateStyle ?? 'medium',
      SyzygyTimestamp.now(),
    );
  };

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
        accessibilityValue={{ text: date ? formatDate(date) : strings.selectDate }}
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
            color: date ? theme.colors.textPrimary : theme.colors.textSecondary,
            fontSize: theme.typography.callout.fontSize,
          }}
        >
          {date ? formatDate(date) : strings.selectDate}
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
