import React from 'react';
import {
  Platform,
  SafeAreaView,
  StatusBar,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';

import { SyzygyTheme } from '../../theme';
import { useTheme } from '../../utils/platform';

export interface SafeAreaWrapperProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

export const SafeAreaWrapper: React.FC<SafeAreaWrapperProps> = ({
  children,
  style,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const background = { backgroundColor: theme.colors.background };

  if (Platform.OS === 'ios') {
    return <SafeAreaView style={[styles.fill, background, style]}>{children}</SafeAreaView>;
  }

  return <View style={[styles.fill, styles.androidTopInset, background, style]}>{children}</View>;
};

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  androidTopInset: {
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 0) : 0,
  },
});
