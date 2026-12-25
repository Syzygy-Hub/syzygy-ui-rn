import React, { useEffect, useRef } from 'react';
import { Animated, Modal, StyleSheet } from 'react-native';

import { SyzygyTheme } from '../../theme';
import { useReduceMotion, useTheme } from '../../utils/platform';
import { Scrim } from '../overlay/Scrim';

export interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  width?: number;
  theme?: SyzygyTheme;
}

export const SideMenu: React.FC<SideMenuProps> = ({
  isOpen,
  onClose,
  children,
  width = 280,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const reduceMotion = useReduceMotion();
  const translateX = useRef(new Animated.Value(-width)).current;

  useEffect(() => {
    Animated.timing(translateX, {
      toValue: isOpen ? 0 : -width,
      duration: reduceMotion ? 0 : 250,
      useNativeDriver: true,
    }).start();
  }, [isOpen, width, reduceMotion, translateX]);

  return (
    <Modal
      visible={isOpen}
      transparent
      animationType={reduceMotion ? 'none' : 'fade'}
      onRequestClose={onClose}
    >
      <Scrim theme={theme} onPress={onClose} />
      <Animated.View
        accessibilityViewIsModal
        onAccessibilityEscape={onClose}
        style={[
          styles.panel,
          {
            width,
            padding: theme.spacing.md,
            paddingTop: theme.spacing.xxl,
            backgroundColor: theme.colors.surface,
            transform: [{ translateX }],
          },
        ]}
      >
        {children}
      </Animated.View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  panel: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    maxWidth: '85%',
  },
});
