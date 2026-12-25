import React from 'react';
import { StyleProp, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';

import { SyzygyTheme } from '../../theme';
import { MIN_TOUCH, useTheme } from '../../utils/platform';

interface SegmentedControlBaseProps<T> {
  options: T[];
  optionTitle: (option: T) => string;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

/** One selected option by default; `multiSelect` lets each option be toggled on its own. */
export type SegmentedControlProps<T> = SegmentedControlBaseProps<T> &
  (
    | { multiSelect?: false; selection: T; onSelectionChange: (option: T) => void }
    | { multiSelect: true; selection: T[]; onSelectionChange: (options: T[]) => void }
  );

export function SegmentedControl<T>(props: SegmentedControlProps<T>) {
  const { options, optionTitle, style, theme: themeProp } = props;
  const theme = useTheme(themeProp);

  const isSelected = (option: T) =>
    props.multiSelect ? props.selection.includes(option) : option === props.selection;

  const press = (option: T) => {
    if (!props.multiSelect) {
      props.onSelectionChange(option);
      return;
    }
    props.onSelectionChange(
      isSelected(option)
        ? props.selection.filter((other) => other !== option)
        : [...props.selection, option],
    );
  };

  return (
    <View
      style={[
        styles.container,
        {
          borderRadius: theme.radius.md,
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
        },
        style,
      ]}
    >
      {options.map((option, index) => {
        const selected = isSelected(option);
        return (
          <TouchableOpacity
            key={index}
            onPress={() => press(option)}
            accessibilityRole={props.multiSelect ? 'checkbox' : 'button'}
            accessibilityState={props.multiSelect ? { selected, checked: selected } : { selected }}
            accessibilityLabel={optionTitle(option)}
            style={[
              styles.segment,
              {
                borderRadius: theme.radius.sm,
                paddingHorizontal: theme.spacing.sm,
              },
              selected ? { backgroundColor: theme.colors.primary } : null,
            ]}
          >
            <Text
              style={{
                color: selected ? theme.colors.onPrimary : theme.colors.textPrimary,
                fontSize: theme.typography.footnote.fontSize,
              }}
            >
              {optionTitle(option)}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderWidth: 1,
    padding: 2,
  },
  segment: {
    flex: 1,
    minHeight: MIN_TOUCH,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
