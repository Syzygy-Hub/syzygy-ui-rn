import React, { useEffect, useRef, useState } from 'react';
import {
  Modal,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
  ViewStyle,
} from 'react-native';

import { SyzygyTheme } from '../../theme';
import { MIN_TOUCH, useReduceMotion, useTheme } from '../../utils/platform';

import { Scrim } from './Scrim';

export interface TooltipProps {
  label: string;
  children: React.ReactNode;
  /** How long the tooltip stays up. It can also be tapped away. */
  durationMs?: number;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

const MAX_WIDTH = 240;

export const Tooltip: React.FC<TooltipProps> = ({
  label,
  children,
  durationMs = 2500,
  style,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const reduceMotion = useReduceMotion();
  const window = useWindowDimensions();
  const anchorRef = useRef<React.ComponentRef<typeof View>>(null);
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const hide = () => setVisible(false);

  const show = () => {
    anchorRef.current?.measure((_x, _y, _width, _height, pageX, pageY) => {
      setPosition({ x: pageX, y: pageY });
      setVisible(true);
    });
  };

  useEffect(() => {
    if (!visible) return undefined;
    const timer = setTimeout(() => setVisible(false), durationMs);
    return () => clearTimeout(timer);
  }, [visible, durationMs]);

  return (
    <>
      <View ref={anchorRef} collapsable={false}>
        <TouchableOpacity onLongPress={show} accessibilityHint={label} style={styles.trigger}>
          {children}
        </TouchableOpacity>
      </View>
      <Modal
        visible={visible}
        transparent
        statusBarTranslucent
        animationType={reduceMotion ? 'none' : 'fade'}
        onRequestClose={hide}
      >
        <Scrim theme={theme} onPress={hide} clear />
        <View
          accessibilityLiveRegion="polite"
          style={[
            styles.bubble,
            theme.elevation.sm,
            {
              borderRadius: theme.radius.sm,
              paddingHorizontal: theme.spacing.sm,
              paddingVertical: theme.spacing.xs,
              // Inverse pair, readable in every theme.
              backgroundColor: theme.colors.textPrimary,
              bottom: window.height - position.y + theme.spacing.xs,
              left: Math.max(
                theme.spacing.sm,
                Math.min(position.x, window.width - MAX_WIDTH - theme.spacing.sm),
              ),
            },
            style,
          ]}
        >
          <Text style={[theme.typography.caption, { color: theme.colors.textInverse }]}>
            {label}
          </Text>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  trigger: {
    minHeight: MIN_TOUCH,
    minWidth: MIN_TOUCH,
    justifyContent: 'center',
  },
  bubble: {
    position: 'absolute',
    maxWidth: MAX_WIDTH,
  },
});
