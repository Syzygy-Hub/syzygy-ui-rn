import React, { useState } from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import type { ValidationRule } from 'syzygy-foundation-rn';

import { SyzygyTheme } from '../../theme';
import { useTheme } from '../../utils/platform';
import { validationMessages } from '../../utils/validation';

export interface FormFieldProps {
  label: string;
  error?: string;
  helperText?: string;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
  /** The field's current value, checked by `rules`. */
  value?: unknown;
  /**
   * The first message of these rules is shown once `value` has changed (compared with
   * `Object.is`), or at once when `showErrors` is set. `error` wins over them.
   */
  rules?: ReadonlyArray<ValidationRule<unknown>>;
  /** Shows rule messages before the value has changed, for example after a submit. */
  showErrors?: boolean;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  error,
  helperText,
  children,
  style,
  theme: themeProp,
  value,
  rules,
  showErrors = false,
}) => {
  const theme = useTheme(themeProp);
  const [initial] = useState(() => value);
  const [changed, setChanged] = useState(false);
  if (!changed && !Object.is(value, initial)) {
    setChanged(true);
  }
  const ruleError =
    rules && (changed || showErrors) ? validationMessages(value, rules)[0] : undefined;
  const message = error || ruleError;
  const hasError = Boolean(message);

  return (
    <View style={style}>
      <Text
        style={[
          styles.label,
          {
            fontSize: theme.typography.footnote.fontSize,
            marginBottom: theme.spacing.xs,
            color: theme.colors.textSecondary,
          },
        ]}
      >
        {label}
      </Text>
      {children}
      {hasError ? (
        <Text
          accessibilityLiveRegion="polite"
          style={[
            styles.caption,
            {
              fontSize: theme.typography.caption.fontSize,
              marginTop: theme.spacing.xs,
              color: theme.colors.error,
            },
          ]}
        >
          {message}
        </Text>
      ) : helperText ? (
        <Text
          style={[
            styles.caption,
            {
              fontSize: theme.typography.caption.fontSize,
              marginTop: theme.spacing.xs,
              color: theme.colors.textSecondary,
            },
          ]}
        >
          {helperText}
        </Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  label: {},
  caption: {},
});
