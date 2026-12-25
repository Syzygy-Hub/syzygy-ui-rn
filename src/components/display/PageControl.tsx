import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import { useTheme } from '../../utils/platform';

export interface PageControlProps {
  pageCount: number;
  currentPage: number;
  /** Lets screen-reader users move between pages. */
  onPageChange?: (page: number) => void;
  activeColor?: string;
  inactiveColor?: string;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

export const PageControl: React.FC<PageControlProps> = ({
  pageCount,
  currentPage,
  onPageChange,
  activeColor,
  inactiveColor,
  style,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const strings = useSyzygyStrings();
  const active = activeColor ?? theme.colors.primary;
  const inactive = inactiveColor ?? theme.colors.border;

  return (
    <View
      style={[styles.container, style]}
      accessible
      accessibilityRole={onPageChange ? 'adjustable' : 'text'}
      accessibilityLabel={strings.pageOf(currentPage + 1, pageCount)}
      accessibilityActions={
        onPageChange ? [{ name: 'increment' }, { name: 'decrement' }] : undefined
      }
      onAccessibilityAction={(event) => {
        const next = currentPage + (event.nativeEvent.actionName === 'increment' ? 1 : -1);
        if (next >= 0 && next < pageCount) onPageChange?.(next);
      }}
    >
      {Array.from({ length: pageCount }, (_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            { marginHorizontal: theme.spacing.xxs },
            { backgroundColor: index === currentPage ? active : inactive },
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 24,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
