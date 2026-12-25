import React from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import { useTheme } from '../../utils/platform';

export interface CountBadgeProps {
  count?: number;
  maxDisplayCount?: number;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

export const CountBadge: React.FC<CountBadgeProps> = ({
  count,
  maxDisplayCount = 99,
  style,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const strings = useSyzygyStrings();

  if (count != null && count > 0) {
    const display = count > maxDisplayCount ? `${maxDisplayCount}+` : `${count}`;
    return (
      <View
        style={[
          styles.numeric,
          {
            borderRadius: theme.radius.full,
            paddingHorizontal: theme.spacing.xs,
            backgroundColor: theme.colors.destructive,
          },
          style,
        ]}
        accessible
        accessibilityLabel={strings.unreadCount(count)}
      >
        <Text
          maxFontSizeMultiplier={1.5}
          style={[
            styles.count,
            {
              fontSize: theme.typography.caption.fontSize,
              color: theme.colors.onDestructive,
            },
          ]}
        >
          {display}
        </Text>
      </View>
    );
  }

  return (
    <View
      style={[styles.dot, { backgroundColor: theme.colors.destructive }, style]}
      accessible
      accessibilityLabel={strings.newItem}
    />
  );
};

const styles = StyleSheet.create({
  numeric: {
    // Keeps a taller row from stretching the badge.
    alignSelf: 'flex-start',
    minWidth: 16,
    minHeight: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  count: {},
});
