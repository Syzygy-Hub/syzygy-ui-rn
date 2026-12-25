import React from 'react';
import {
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { SyzygyTheme } from '../../theme';
import { MIN_TOUCH, useReduceMotion, useTheme } from '../../utils/platform';

import { Scrim } from './Scrim';

export interface ActionSheetAction {
  label: string;
  isDestructive?: boolean;
  onPress: () => void;
}

export interface ActionSheetProps {
  visible: boolean;
  onClose: () => void;
  actions: ActionSheetAction[];
  theme?: SyzygyTheme;
}

export const ActionSheet: React.FC<ActionSheetProps> = ({
  visible,
  onClose,
  actions,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const reduceMotion = useReduceMotion();

  return (
    <Modal
      visible={visible}
      transparent
      animationType={reduceMotion ? 'none' : 'fade'}
      onRequestClose={onClose}
    >
      <View style={styles.frame}>
        <Scrim theme={theme} onPress={onClose} />
        <View
          accessibilityViewIsModal
          onAccessibilityEscape={onClose}
          style={[
            styles.sheet,
            {
              borderTopLeftRadius: theme.radius.lg,
              borderTopRightRadius: theme.radius.lg,
              paddingTop: theme.spacing.xs,
              paddingBottom: Platform.OS === 'ios' ? theme.spacing.xl : theme.spacing.xs,
              backgroundColor: theme.colors.surface,
            },
          ]}
        >
          <ScrollView bounces={false}>
            {actions.map((action, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => {
                  onClose();
                  action.onPress();
                }}
                accessibilityRole="button"
                accessibilityLabel={action.label}
                style={[
                  styles.action,
                  { paddingHorizontal: theme.spacing.lg },
                  index > 0
                    ? [styles.actionDivider, { borderTopColor: theme.colors.border }]
                    : null,
                ]}
              >
                <Text
                  style={[
                    theme.typography.callout,
                    {
                      color: action.isDestructive
                        ? theme.colors.destructive
                        : theme.colors.textPrimary,
                    },
                  ]}
                >
                  {action.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  frame: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    maxHeight: '80%',
  },
  action: {
    minHeight: MIN_TOUCH,
    justifyContent: 'center',
  },
  actionDivider: {
    borderTopWidth: 1,
  },
});
