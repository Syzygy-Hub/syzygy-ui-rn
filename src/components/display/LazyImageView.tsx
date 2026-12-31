import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Image, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { AnalyticsProvider, createAnalyticsEvent, LoggerProtocol } from 'syzygy-foundation-rn';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import { imageHost, isLoadableImageUri } from '../../utils/imageAddress';
import { useTheme } from '../../utils/platform';
import { SkeletonView } from '../feedback/SkeletonView';

export interface LazyImageViewProps {
  /** An `http` or `https` address. Other kinds are not loaded. */
  uri: string | null | undefined;
  /** Describes the image. Without it the image is treated as decorative. */
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  resizeMode?: 'cover' | 'contain' | 'stretch' | 'center';
  theme?: SyzygyTheme;
  /** Told of a failed load, with the host and the reason only. */
  logger?: LoggerProtocol;
  analytics?: AnalyticsProvider;
}

/** The whole load may take this long. */
const TIMEOUT_MS = 15_000;

type Status = 'loading' | 'loaded' | 'error';

export const LazyImageView: React.FC<LazyImageViewProps> = ({
  uri,
  accessibilityLabel,
  style,
  resizeMode = 'cover',
  theme: themeProp,
  logger,
  analytics,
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
  const allowed = !!uri && isLoadableImageUri(uri);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // Read when a load fails, so that new provider objects do not restart the load.
  const sinks = useRef({ logger, analytics });
  useEffect(() => {
    sinks.current = { logger, analytics };
  });

  const report = useCallback((address: string, reason: string) => {
    const details = { host: imageHost(address), reason };
    sinks.current.logger?.warning('Image load failed', details);
    sinks.current.analytics?.track(createAnalyticsEvent('image_load_failed', details));
  }, []);

  const finish = (address: string, next: Status) => {
    clearTimeout(timer.current);
    setLoad({ uri: address, status: next });
  };

  useEffect(() => {
    if (!uri?.trim()) return undefined;
    if (!isLoadableImageUri(uri)) {
      report(uri, 'unsupported_address');
      return undefined;
    }
    timer.current = setTimeout(() => {
      setLoad({ uri, status: 'error' });
      report(uri, 'timeout');
    }, TIMEOUT_MS);
    return () => clearTimeout(timer.current);
  }, [uri, report]);

  if (!uri || !allowed || status === 'error') {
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
        onLoad={() => finish(uri, 'loaded')}
        onError={() => {
          finish(uri, 'error');
          report(uri, 'network');
        }}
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
