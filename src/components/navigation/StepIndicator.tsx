import React from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import { useTheme } from '../../utils/platform';
import { useWholeWords } from '../../utils/wholeWords';

export interface StepIndicatorProps {
  steps: string[];
  currentStep: number;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({
  steps,
  currentStep,
  style,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const strings = useSyzygyStrings();
  const wholeWords = useWholeWords();

  return (
    <View
      style={[styles.container, style]}
      accessible
      accessibilityLabel={[strings.stepOf(currentStep + 1, steps.length), steps[currentStep]]
        .filter(Boolean)
        .join(', ')}
    >
      {steps.map((label, index) => {
        const isCompleted = index < currentStep;
        const isActive = index === currentStep;
        const isPending = index > currentStep;

        return (
          <React.Fragment key={label}>
            <View style={styles.stepColumn}>
              <View
                style={[
                  styles.node,
                  isCompleted
                    ? {
                        backgroundColor: theme.colors.primary,
                        borderColor: theme.colors.primary,
                      }
                    : isActive
                      ? [styles.nodeActive, { borderColor: theme.colors.primary }]
                      : {
                          backgroundColor: theme.colors.surfaceSecondary,
                          borderColor: theme.colors.border,
                        },
                ]}
              >
                {isCompleted ? (
                  <Text
                    allowFontScaling={false}
                    style={[
                      styles.checkmark,
                      {
                        fontSize: theme.typography.caption.fontSize,
                        color: theme.colors.onPrimary,
                      },
                    ]}
                  >
                    {'✓'}
                  </Text>
                ) : null}
              </View>
              <Text
                {...wholeWords(label, 2)}
                style={[
                  styles.label,
                  {
                    fontSize: theme.typography.caption.fontSize,
                    marginTop: theme.spacing.xxs,
                    color: isPending ? theme.colors.textSecondary : theme.colors.textPrimary,
                  },
                ]}
              >
                {label}
              </Text>
            </View>
            {index < steps.length - 1 ? (
              <View
                style={[
                  styles.connector,
                  {
                    backgroundColor: isCompleted ? theme.colors.primary : theme.colors.border,
                  },
                ]}
              />
            ) : null}
          </React.Fragment>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepColumn: {
    alignItems: 'center',
    width: 64,
  },
  node: {
    minWidth: 24,
    minHeight: 24,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeActive: {
    backgroundColor: 'transparent',
    borderWidth: 2,
  },
  label: {
    textAlign: 'center',
  },
  connector: {
    flex: 1,
    height: 1,
    marginTop: 12,
  },
  checkmark: {},
});
