import React from 'react';
import { KeyboardAvoidingView, Modal, Platform, ScrollView, StyleSheet, View } from 'react-native';

import { SyzygyTheme } from '../../theme';
import { useReduceMotion, useTheme } from '../../utils/platform';

import { Scrim } from './Scrim';

export interface ModalDialogProps {
  visible: boolean;
  onDismiss: () => void;
  children: React.ReactNode;
  theme?: SyzygyTheme;
}

export const ModalDialog: React.FC<ModalDialogProps> = ({
  visible,
  onDismiss,
  children,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const reduceMotion = useReduceMotion();

  return (
    <Modal
      visible={visible}
      transparent
      animationType={reduceMotion ? 'none' : 'fade'}
      onRequestClose={onDismiss}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={[styles.frame, { padding: theme.spacing.lg }]}
      >
        <Scrim theme={theme} onPress={onDismiss} />
        <View
          testID="syzygy-dialog"
          accessibilityViewIsModal
          onAccessibilityEscape={onDismiss}
          style={[
            styles.card,
            { borderRadius: theme.radius.lg, backgroundColor: theme.colors.surface },
          ]}
        >
          <ScrollView
            bounces={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ padding: theme.spacing.lg }}
          >
            {children}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  frame: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 400,
    maxHeight: '90%',
  },
});
