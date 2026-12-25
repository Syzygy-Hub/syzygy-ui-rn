import React, { useEffect, useRef } from 'react';
import {
  Animated,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';

import { SyzygyTheme } from '../../theme';
import { useReduceMotion, useTheme } from '../../utils/platform';

import { Scrim } from './Scrim';

export interface BottomSheetProps {
  visible: boolean;
  onDismiss: () => void;
  children: React.ReactNode;
  /** Set to `false` when the content scrolls itself, for example a `FlatList`. */
  scrollable?: boolean;
  theme?: SyzygyTheme;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  visible,
  onDismiss,
  children,
  scrollable = true,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const reduceMotion = useReduceMotion();
  const { height } = useWindowDimensions();
  const translateY = useRef(new Animated.Value(height)).current;

  useEffect(() => {
    if (!visible) {
      translateY.setValue(height);
      return;
    }
    Animated.timing(translateY, {
      toValue: 0,
      duration: reduceMotion ? 0 : 250,
      useNativeDriver: true,
    }).start();
  }, [visible, height, reduceMotion, translateY]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType={reduceMotion ? 'none' : 'fade'}
      onRequestClose={onDismiss}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.frame}
      >
        <Scrim theme={theme} onPress={onDismiss} />
        <Animated.View
          testID="syzygy-sheet"
          accessibilityViewIsModal
          onAccessibilityEscape={onDismiss}
          style={[
            styles.sheet,
            {
              borderTopLeftRadius: theme.radius.lg,
              borderTopRightRadius: theme.radius.lg,
              padding: theme.spacing.lg,
              paddingBottom: Platform.OS === 'ios' ? theme.spacing.xl : theme.spacing.lg,
              backgroundColor: theme.colors.surface,
              transform: [{ translateY }],
            },
          ]}
        >
          <View
            accessibilityElementsHidden
            importantForAccessibility="no"
            style={[
              styles.handle,
              { backgroundColor: theme.colors.border, marginBottom: theme.spacing.md },
            ]}
          />
          {scrollable ? (
            <ScrollView bounces={false} keyboardShouldPersistTaps="handled">
              {children}
            </ScrollView>
          ) : (
            children
          )}
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  frame: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    maxHeight: '90%',
  },
  handle: {
    alignSelf: 'center',
    width: 36,
    height: 4,
    borderRadius: 2,
  },
});
