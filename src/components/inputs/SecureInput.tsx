import React, { useState } from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TextInput as RNTextInput,
  TextInputProps as RNTextInputProps,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import { MIN_TOUCH, useTheme } from '../../utils/platform';

export interface SecureInputProps extends Omit<RNTextInputProps, 'style' | 'secureTextEntry'> {
  label: string;
  error?: string;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  theme?: SyzygyTheme;
}

/** Autocorrect, spell check and automatic capitals are always off, also while the text is shown. */
export const SecureInput: React.FC<SecureInputProps> = ({
  label,
  error,
  style,
  accessibilityLabel,
  theme: themeProp,
  ...rest
}) => {
  const theme = useTheme(themeProp);
  const strings = useSyzygyStrings();
  const [visible, setVisible] = useState(false);
  const hasError = Boolean(error);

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
      <View
        style={[
          styles.inputRow,
          {
            borderRadius: theme.radius.md,
            paddingHorizontal: theme.spacing.md,
            backgroundColor: theme.colors.surface,
            borderColor: hasError ? theme.colors.error : theme.colors.border,
          },
        ]}
      >
        <RNTextInput
          accessibilityLabel={accessibilityLabel ?? label}
          accessibilityHint={error}
          placeholderTextColor={theme.colors.textSecondary}
          secureTextEntry={!visible}
          style={[
            styles.input,
            {
              fontSize: theme.typography.callout.fontSize,
              color: theme.colors.textPrimary,
            },
          ]}
          {...rest}
          // After `rest`, so that a secret never reaches suggestions, also while it is shown.
          autoCorrect={false}
          spellCheck={false}
          autoCapitalize="none"
        />
        <TouchableOpacity
          onPress={() => setVisible((v) => !v)}
          accessibilityRole="button"
          accessibilityLabel={visible ? strings.hidePassword : strings.showPassword}
          style={styles.toggle}
        >
          <Text
            style={[
              styles.toggleText,
              {
                color: theme.colors.primary,
              },
            ]}
          >
            {visible ? strings.hide : strings.show}
          </Text>
        </TouchableOpacity>
      </View>
      {hasError ? (
        <Text
          style={[
            styles.error,
            {
              fontSize: theme.typography.caption.fontSize,
              marginTop: theme.spacing.xs,
              color: theme.colors.error,
            },
          ]}
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  label: {},
  inputRow: {
    minHeight: MIN_TOUCH,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  input: {
    flex: 1,
    minHeight: MIN_TOUCH,
  },
  toggle: {
    minWidth: MIN_TOUCH,
    minHeight: MIN_TOUCH,
    alignItems: 'center',
    justifyContent: 'center',
  },
  error: {},
  toggleText: {},
});
