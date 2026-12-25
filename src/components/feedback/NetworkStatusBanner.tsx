import React from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import { useTheme } from '../../utils/platform';

export interface NetworkStatusBannerProps {
  isOffline: boolean;
  anchor?: 'top' | 'bottom';
  message?: string;
  manualOverride?: boolean;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

export const NetworkStatusBanner: React.FC<NetworkStatusBannerProps> = ({
  isOffline,
  anchor = 'top',
  message,
  manualOverride,
  style,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const strings = useSyzygyStrings();
  const visible = manualOverride ?? isOffline;
  const text = message ?? strings.noInternet;

  if (!visible) {
    return null;
  }

  return (
    <View
      style={[
        styles.banner,
        { paddingHorizontal: theme.spacing.md, backgroundColor: theme.colors.error },
        anchor === 'top' ? styles.anchorTop : styles.anchorBottom,
        style,
      ]}
      accessible
      accessibilityRole="alert"
      accessibilityLabel={text}
      accessibilityLiveRegion="assertive"
    >
      <Text
        style={[
          styles.text,
          {
            fontSize: theme.typography.footnote.fontSize,
            color: theme.colors.onError,
          },
        ]}
      >
        {text}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  banner: {
    minHeight: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  anchorTop: {
    width: '100%',
  },
  anchorBottom: {
    width: '100%',
  },
  text: {},
});
