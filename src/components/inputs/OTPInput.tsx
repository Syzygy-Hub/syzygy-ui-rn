import React, { useState } from 'react';
import {
  Platform,
  StyleProp,
  StyleSheet,
  Text,
  TextInput as RNTextInput,
  View,
  ViewStyle,
} from 'react-native';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import { sanitizeOneTimeCode } from '../../utils/inputParsers';
import { MIN_TOUCH, useTheme } from '../../utils/platform';

export interface OTPInputProps {
  length?: number;
  code: string;
  onCodeChange: (code: string) => void;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  theme?: SyzygyTheme;
}

/**
 * Digit boxes drawn over one invisible text field, so that system code autofill, paste and
 * backspace work as they do in any other field.
 */
export const OTPInput: React.FC<OTPInputProps> = ({
  length = 6,
  code,
  onCodeChange,
  style,
  accessibilityLabel,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const strings = useSyzygyStrings();
  const [isFocused, setIsFocused] = useState(false);
  const current = sanitizeOneTimeCode(code, length);

  const handleChangeText = (text: string) => {
    // A whole code pasted after some typed digits replaces them.
    const added = text.startsWith(current)
      ? sanitizeOneTimeCode(text.slice(current.length), length)
      : '';
    onCodeChange(sanitizeOneTimeCode(added.length >= length ? added : text, length));
  };

  const active = Math.min(current.length, length - 1);
  const gapAfter = (index: number) => (index < length - 1 ? theme.spacing.sm : 0);

  return (
    <View style={[styles.container, style]}>
      {Array.from({ length }, (_, index) => (
        <View
          key={index}
          testID={`syzygy-otp-box-${index}`}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={[
            styles.box,
            {
              borderRadius: theme.radius.md,
              marginRight: gapAfter(index),
              backgroundColor: theme.colors.surface,
              borderColor: isFocused && index === active ? theme.colors.focus : theme.colors.border,
            },
          ]}
        >
          <Text
            style={[
              theme.typography.body,
              {
                fontWeight: theme.typography.headline.fontWeight,
                color: theme.colors.textPrimary,
              },
            ]}
          >
            {current[index] ?? ''}
          </Text>
        </View>
      ))}
      <RNTextInput
        value={current}
        onChangeText={handleChangeText}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete={Platform.OS === 'android' ? 'sms-otp' : 'one-time-code'}
        caretHidden
        underlineColorAndroid="transparent"
        selectionColor="transparent"
        accessibilityLabel={accessibilityLabel ?? strings.oneTimeCode}
        style={styles.input}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
  },
  box: {
    minWidth: 44,
    minHeight: MIN_TOUCH,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // The text itself is invisible; the boxes show the digits. A tiny font keeps the cursor
  // at the end wherever the row is tapped.
  input: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    color: 'transparent',
    fontSize: 1,
    padding: 0,
  },
});
