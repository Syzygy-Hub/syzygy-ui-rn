import React from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { SyzygyTheme } from '../../theme';
import { useTheme } from '../../utils/platform';
import { DividerLine } from '../display/DividerLine';

export interface LabeledDividerProps {
  label: string;
  alignment?: 'leading' | 'center' | 'trailing';
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

export const LabeledDivider: React.FC<LabeledDividerProps> = ({
  label,
  alignment = 'center',
  style,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);

  const leadingFlex = alignment === 'leading' ? 1 : alignment === 'trailing' ? 4 : 1;
  const trailingFlex = alignment === 'trailing' ? 1 : alignment === 'leading' ? 4 : 1;

  return (
    <View style={[styles.row, style]}>
      <DividerLine style={{ flex: leadingFlex }} theme={theme} />
      <Text
        style={[
          theme.typography.footnote,
          styles.label,
          {
            marginHorizontal: theme.spacing.sm,
            color: theme.colors.textSecondary,
          },
        ]}
      >
        {label}
      </Text>
      <DividerLine style={{ flex: trailingFlex }} theme={theme} />
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    flexShrink: 1,
  },
});
