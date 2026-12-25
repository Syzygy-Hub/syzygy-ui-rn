import React, { useState } from 'react';
import { Image, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import { useTheme } from '../../utils/platform';
import { SkeletonView } from '../feedback/SkeletonView';

export interface LazyImageViewProps {
  uri: string | null | undefined;
  /** Describes the image. Without it the image is treated as decorative. */
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  resizeMode?: 'cover' | 'contain' | 'stretch' | 'center';
  theme?: SyzygyTheme;
}

type Status = 'loading' | 'loaded' | 'error';

export const LazyImageView: React.FC<LazyImageViewProps> = ({
  uri,
  accessibilityLabel,
  style,
  resizeMode = 'cover',
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const strings = useSyzygyStrings();
  const [load, setLoad] = useState<{ uri: typeof uri; status: Status }>({ uri, status: 'loading' });

  // A new URL starts again, even after an earlier failure.
  if (load.uri !== uri) {
    setLoad({ uri, status: 'loading' });
  }
  const status: Status = load.uri === uri ? load.status : 'loading';
  const described = accessibilityLabel != null;

  if (!uri || status === 'error') {
    return (
      <View
        style={[styles.fallback, { backgroundColor: theme.colors.surfaceTertiary }, style]}
        accessible={described}
        accessibilityRole={described ? 'image' : undefined}
        accessibilityLabel={described ? `${accessibilityLabel}, ${strings.imageFailed}` : undefined}
      >
        <Text
          accessibilityElementsHidden
          importantForAccessibility="no"
          style={{ color: theme.colors.textSecondary }}
        >
          {'🖼'}
        </Text>
      </View>
    );
  }

  return (
    <View style={style}>
      {status === 'loading' ? (
        <SkeletonView borderRadius={0} style={styles.placeholder} theme={theme} />
      ) : null}
      <Image
        key={uri}
        source={{ uri }}
        resizeMode={resizeMode}
        onLoad={() => setLoad({ uri, status: 'loaded' })}
        onError={() => setLoad({ uri, status: 'error' })}
        accessible={described}
        accessibilityLabel={accessibilityLabel}
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    height: undefined,
  },
});
