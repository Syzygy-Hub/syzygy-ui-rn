import React, { useRef, useState } from 'react';
import {
  Modal,
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View,
  ViewStyle,
} from 'react-native';

import { SyzygyTheme } from '../../theme';
import { MIN_TOUCH, useReduceMotion, useTheme } from '../../utils/platform';

import { Scrim } from './Scrim';

export interface PopoverProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  /** Screen-reader label of the trigger, when its content has no text. */
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

const MAX_WIDTH = 260;

export const Popover: React.FC<PopoverProps> = ({
  trigger,
  children,
  accessibilityLabel,
  style,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const reduceMotion = useReduceMotion();
  const window = useWindowDimensions();
  const anchorRef = useRef<React.ComponentRef<typeof View>>(null);
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0, height: 0 });
  const close = () => setVisible(false);

  const open = () => {
    anchorRef.current?.measure((_x, _y, _width, height, pageX, pageY) => {
      setPosition({ x: pageX, y: pageY, height });
      setVisible(true);
    });
  };

  return (
    <>
      <View ref={anchorRef} collapsable={false}>
        <TouchableOpacity
          onPress={open}
          accessibilityRole="button"
          accessibilityLabel={accessibilityLabel}
          accessibilityState={{ expanded: visible }}
          style={styles.trigger}
        >
          {trigger}
        </TouchableOpacity>
      </View>
      <Modal
        visible={visible}
        transparent
        statusBarTranslucent
        animationType={reduceMotion ? 'none' : 'fade'}
        onRequestClose={close}
      >
        <Scrim theme={theme} onPress={close} clear />
        <View
          accessibilityViewIsModal
          onAccessibilityEscape={close}
          style={[
            styles.bubble,
            theme.elevation.md,
            {
              borderRadius: theme.radius.md,
              padding: theme.spacing.sm,
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              top: position.y + position.height + theme.spacing.xs,
              left: Math.max(
                theme.spacing.sm,
                Math.min(position.x, window.width - MAX_WIDTH - theme.spacing.sm),
              ),
            },
            style,
          ]}
        >
          {children}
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
    borderWidth: 1,
    maxWidth: MAX_WIDTH,
  },
});
