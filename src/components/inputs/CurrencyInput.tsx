import React, { useState } from 'react';
import { StyleProp, StyleSheet, TextInput as RNTextInput, View, ViewStyle } from 'react-native';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import {
  currencyFractionDigits,
  decimalSeparator,
  parseCurrencyInput,
} from '../../utils/inputParsers';
import { MIN_TOUCH, useTheme } from '../../utils/platform';

export interface CurrencyInputProps {
  value: number | null;
  /** Called with `null` when the field has no amount. */
  onValueChange: (value: number | null) => void;
  currency?: string;
  locale?: string;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  theme?: SyzygyTheme;
}

export const CurrencyInput: React.FC<CurrencyInputProps> = ({
  value,
  onValueChange,
  currency = 'USD',
  locale = 'en-US',
  style,
  accessibilityLabel,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const strings = useSyzygyStrings();
  const options = { locale, currency };
  const digits = currencyFractionDigits(currency);
  const formatter = new Intl.NumberFormat(locale.replace('_', '-'), {
    style: 'currency',
    currency,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });

  const editable = (amount: number | null) => {
    if (amount == null) return '';
    const plain = Number.isInteger(amount) ? String(amount) : amount.toFixed(digits);
    return plain.replace('.', decimalSeparator(locale));
  };

  const [isFocused, setIsFocused] = useState(false);
  const [draft, setDraft] = useState({ seen: value, text: editable(value) });

  // Follow outside changes of `value` without rewriting what the user is typing.
  if (!Object.is(draft.seen, value)) {
    const typed = parseCurrencyInput(draft.text, options).value;
    setDraft({ seen: value, text: typed === value ? draft.text : editable(value) });
  }

  const handleChangeText = (input: string) => {
    const result = parseCurrencyInput(input, options);
    setDraft((previous) => ({ ...previous, text: result.text }));
    onValueChange(result.value);
  };

  const formatted = value == null ? '' : formatter.format(value);

  return (
    <View style={style}>
      <RNTextInput
        value={isFocused ? draft.text : formatted}
        onChangeText={handleChangeText}
        onFocus={() => {
          setDraft({ seen: value, text: editable(value) });
          setIsFocused(true);
        }}
        onBlur={() => setIsFocused(false)}
        keyboardType={digits === 0 ? 'number-pad' : 'decimal-pad'}
        placeholder={formatter.format(0)}
        placeholderTextColor={theme.colors.textSecondary}
        accessibilityLabel={accessibilityLabel ?? strings.currencyAmount}
        style={[
          styles.input,
          {
            borderRadius: theme.radius.md,
            paddingHorizontal: theme.spacing.md,
            fontSize: theme.typography.callout.fontSize,
            color: theme.colors.textPrimary,
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.surface,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    minHeight: MIN_TOUCH,
    borderWidth: 1,
  },
});
