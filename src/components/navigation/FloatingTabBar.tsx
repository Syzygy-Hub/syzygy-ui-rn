import React from 'react';
import { StyleProp, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';

import { SyzygyTheme } from '../../theme';
import { MIN_TOUCH, useTheme } from '../../utils/platform';

import { TabBarItem } from './TabBarItem';

export interface FloatingTabBarProps<T> {
  items: TabBarItem<T>[];
  selection: T;
  onSelectionChange: (tag: T) => void;
  /** `false` gives a compact, icon-only pill. Labels are still read by screen readers. */
  showLabels?: boolean;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

export function FloatingTabBar<T>({
  items,
  selection,
  onSelectionChange,
  showLabels = true,
  style,
  theme: themeProp,
}: FloatingTabBarProps<T>) {
  const theme = useTheme(themeProp);

  return (
    <View
      accessibilityRole="tablist"
      style={[
        styles.container,
        theme.elevation.md,
        {
          borderRadius: theme.radius.full,
          paddingVertical: theme.spacing.xs,
          paddingHorizontal: theme.spacing.xs,
          backgroundColor: theme.colors.surface,
        },
        style,
      ]}
    >
      {items.map((item, index) => {
        const selected = item.tag === selection;
        return (
          <TouchableOpacity
            key={index}
            onPress={() => onSelectionChange(item.tag)}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={item.label}
            style={[
              showLabels ? styles.item : styles.iconItem,
              {
                borderRadius: theme.radius.full,
                paddingHorizontal: theme.spacing.sm,
                paddingVertical: theme.spacing.xs,
              },
              selected ? { backgroundColor: theme.colors.primaryMuted } : null,
            ]}
          >
            {item.icon}
            {showLabels ? (
              <Text
                style={[
                  theme.typography.caption,
                  {
                    color: selected ? theme.colors.textPrimary : theme.colors.textSecondary,
                    marginTop: theme.spacing.xxs,
                  },
                ]}
              >
                {item.label}
              </Text>
            ) : null}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignSelf: 'center',
  },
  item: {
    minWidth: 64,
    minHeight: MIN_TOUCH,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconItem: {
    minWidth: MIN_TOUCH,
    minHeight: MIN_TOUCH,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
