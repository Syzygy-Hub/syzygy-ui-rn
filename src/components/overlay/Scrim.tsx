import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { scrimColor, SyzygyTheme, useSyzygyStrings } from '../../theme';

/**
 * The translucent, tappable backdrop. It is a sibling behind the content, never its parent, so
 * the content stays opaque and its elements stay separately accessible. Not exported.
 */
export const Scrim: React.FC<{ theme: SyzygyTheme; onPress: () => void; clear?: boolean }> = ({
  theme,
  onPress,
  clear = false,
}) => {
  const strings = useSyzygyStrings();
  return (
    <Pressable
      testID="syzygy-scrim"
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={strings.close}
      style={[
        StyleSheet.absoluteFill,
        clear ? null : { backgroundColor: scrimColor(theme.colors) },
      ]}
    />
  );
};
