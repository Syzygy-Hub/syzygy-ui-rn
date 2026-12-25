import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

import { SyzygyTheme } from '../../theme';
import { useTheme } from '../../utils/platform';

export interface DividerLineProps {
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

/** A hairline horizontal rule. */
export const DividerLine: React.FC<DividerLineProps> = ({ style, theme: themeProp }) => {
  const theme = useTheme(themeProp);

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.line, { backgroundColor: theme.colors.border }, style]}
    />
  );
};

const styles = StyleSheet.create({
  line: {
    height: StyleSheet.hairlineWidth,
    width: '100%',
  },
});
