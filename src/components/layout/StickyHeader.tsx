import React from 'react';
import { ScrollView, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

import { SyzygyTheme } from '../../theme';
import { useTheme } from '../../utils/platform';

export interface StickyHeaderProps {
  header: React.ReactNode;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

export const StickyHeader: React.FC<StickyHeaderProps> = ({
  header,
  children,
  style,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);

  return (
    // Android scrolls inside another scrolling view only with `nestedScrollEnabled`.
    <ScrollView style={[styles.flex, style]} stickyHeaderIndices={[0]} nestedScrollEnabled>
      {/* Opaque, so content does not show through the stuck header. */}
      <View style={{ backgroundColor: theme.colors.background }}>{header}</View>
      {children}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
});
