import React, { useState } from 'react';
import { StyleProp, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';

import { SyzygyTheme } from '../../theme';
import { MIN_TOUCH, useTheme } from '../../utils/platform';
import { OptionSheet } from '../overlay/OptionSheet';

export interface DropdownProps<T> {
  label: string;
  selection: T;
  options: T[];
  onSelectionChange: (option: T) => void;
  optionTitle: (option: T) => string;
  /** Adds a case-insensitive filter field above the options. */
  searchable?: boolean;
  searchPlaceholder?: string;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  theme?: SyzygyTheme;
}

export function Dropdown<T>({
  label,
  selection,
  options,
  onSelectionChange,
  optionTitle,
  searchable,
  searchPlaceholder,
  style,
  accessibilityLabel,
  theme: themeProp,
}: DropdownProps<T>) {
  const theme = useTheme(themeProp);
  const [open, setOpen] = useState(false);

  return (
    <View style={style}>
      <Text
        style={[
          theme.typography.footnote,
          { marginBottom: theme.spacing.xs, color: theme.colors.textSecondary },
        ]}
      >
        {label}
      </Text>
      <TouchableOpacity
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityValue={{ text: optionTitle(selection) }}
        accessibilityState={{ expanded: open }}
        style={[
          styles.trigger,
          {
            borderRadius: theme.radius.md,
            paddingHorizontal: theme.spacing.md,
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <Text style={[theme.typography.callout, styles.value, { color: theme.colors.textPrimary }]}>
          {optionTitle(selection)}
        </Text>
        <Text style={{ color: theme.colors.textSecondary }}>{'⌄'}</Text>
      </TouchableOpacity>
      <OptionSheet
        visible={open}
        onClose={() => setOpen(false)}
        options={options}
        optionTitle={optionTitle}
        isSelected={(option) => option === selection}
        onSelect={onSelectionChange}
        searchable={searchable}
        searchPlaceholder={searchPlaceholder}
        theme={theme}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  trigger: {
    minHeight: MIN_TOUCH,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  value: {
    flexShrink: 1,
  },
});
