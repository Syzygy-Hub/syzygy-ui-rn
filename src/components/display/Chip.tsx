import React from 'react';
import { StyleProp, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import { MIN_TOUCH, useTheme } from '../../utils/platform';

export interface ChipProps {
  text: string;
  onRemove?: () => void;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

/** A compact tag/chip with an optional trailing remove button. */
export const Chip: React.FC<ChipProps> = ({ text, onRemove, style, theme: themeProp }) => {
  const theme = useTheme(themeProp);
  const strings = useSyzygyStrings();
  // A removable chip gets its height from the remove button's touch target.
  const chipPadding = onRemove ? 0 : theme.spacing.xs;

  return (
    <View
      style={[
        styles.container,
        {
          paddingHorizontal: theme.spacing.sm,
          paddingVertical: chipPadding,
          borderRadius: theme.radius.full,
          backgroundColor: theme.colors.surfaceSecondary,
          borderColor: theme.colors.border,
        },
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            fontSize: theme.typography.footnote.fontSize,
            color: theme.colors.textPrimary,
          },
        ]}
      >
        {text}
      </Text>
      {onRemove ? (
        <TouchableOpacity
          onPress={onRemove}
          accessibilityRole="button"
          accessibilityLabel={strings.removeTag(text)}
          style={[styles.remove, { marginLeft: theme.spacing.xs }]}
        >
          <Text style={{ color: theme.colors.textSecondary }}>{'✕'}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderWidth: 1,
  },
  remove: {
    minWidth: MIN_TOUCH,
    minHeight: MIN_TOUCH,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {},
});
