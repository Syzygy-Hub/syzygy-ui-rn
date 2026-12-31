import React, { useState } from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TextInput as RNTextInput,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import { sanitizePhoneNumber } from '../../utils/inputParsers';
import { formatPhoneNumber } from '../../utils/phoneFormat';
import { MIN_TOUCH, useTheme } from '../../utils/platform';
import { OptionSheet } from '../overlay/OptionSheet';

export interface PhoneCountry {
  code: string;
  name: string;
  flag: string;
  dialCode: string;
}

export const DEFAULT_PHONE_COUNTRIES: PhoneCountry[] = [
  { code: 'US', name: 'United States', flag: '🇺🇸', dialCode: '+1' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦', dialCode: '+1' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧', dialCode: '+44' },
  { code: 'IN', name: 'India', flag: '🇮🇳', dialCode: '+91' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺', dialCode: '+61' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪', dialCode: '+49' },
  { code: 'FR', name: 'France', flag: '🇫🇷', dialCode: '+33' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵', dialCode: '+81' },
  { code: 'CN', name: 'China', flag: '🇨🇳', dialCode: '+86' },
  { code: 'BR', name: 'Brazil', flag: '🇧🇷', dialCode: '+55' },
  { code: 'MX', name: 'Mexico', flag: '🇲🇽', dialCode: '+52' },
  { code: 'ZA', name: 'South Africa', flag: '🇿🇦', dialCode: '+27' },
  { code: 'SG', name: 'Singapore', flag: '🇸🇬', dialCode: '+65' },
  { code: 'AE', name: 'United Arab Emirates', flag: '🇦🇪', dialCode: '+971' },
  { code: 'NZ', name: 'New Zealand', flag: '🇳🇿', dialCode: '+64' },
];

export interface PhoneInputProps {
  value: string;
  /**
   * `raw` is the digits, with a leading "+" if typed, or "" when cleared. `formatted` adds the
   * flag and dial code of the selected country (not added to a number that starts with "+").
   */
  onChangeText: (raw: string, formatted: string) => void;
  countries?: PhoneCountry[];
  selectedCountryCode?: string;
  onCountryChange?: (country: PhoneCountry) => void;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  theme?: SyzygyTheme;
}

const formatPhone = (raw: string, country: PhoneCountry): string => {
  if (!raw) return '';
  return raw.startsWith('+') ? raw : `${country.flag} ${country.dialCode} ${raw}`;
};

export const PhoneInput: React.FC<PhoneInputProps> = ({
  value,
  onChangeText,
  countries = DEFAULT_PHONE_COUNTRIES,
  selectedCountryCode,
  onCountryChange,
  style,
  accessibilityLabel,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const strings = useSyzygyStrings();
  const [pickerOpen, setPickerOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const [picked, setPicked] = useState<string | undefined>(undefined);
  const code = selectedCountryCode ?? picked;
  const country = countries.find((c) => c.code === code) ?? countries[0];
  const raw = sanitizePhoneNumber(value);

  const emit = (next: string, nextCountry: PhoneCountry) =>
    onChangeText(next, formatPhone(next, nextCountry));

  const handleCountrySelect = (next: PhoneCountry) => {
    setPicked(next.code);
    onCountryChange?.(next);
    emit(raw, next);
  };

  return (
    <View style={style}>
      <View
        style={[
          styles.row,
          {
            borderRadius: theme.radius.md,
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <TouchableOpacity
          onPress={() => setPickerOpen(true)}
          accessibilityRole="button"
          accessibilityLabel={strings.countryCode(country.name, country.dialCode)}
          accessibilityState={{ expanded: pickerOpen }}
          style={[styles.prefix, { paddingHorizontal: theme.spacing.sm }]}
        >
          <Text style={{ color: theme.colors.textPrimary }}>
            {`${country.flag} ${country.dialCode}`}
          </Text>
        </TouchableOpacity>
        <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />
        <RNTextInput
          // Grouped only while not focused: rewriting text during typing drops keys.
          value={focused ? raw : formatPhoneNumber(raw, country.dialCode)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChangeText={(text) => emit(sanitizePhoneNumber(text), country)}
          keyboardType="phone-pad"
          textContentType="telephoneNumber"
          autoComplete="tel"
          placeholder={strings.phoneNumber}
          placeholderTextColor={theme.colors.textSecondary}
          accessibilityLabel={accessibilityLabel ?? strings.phoneNumber}
          style={[
            styles.input,
            {
              paddingHorizontal: theme.spacing.sm,
              fontSize: theme.typography.callout.fontSize,
              color: theme.colors.textPrimary,
            },
          ]}
        />
      </View>
      <OptionSheet
        visible={pickerOpen}
        onClose={() => setPickerOpen(false)}
        options={countries}
        optionTitle={(item) => `${item.flag}  ${item.name} (${item.dialCode})`}
        isSelected={(item) => item.code === country.code}
        onSelect={handleCountrySelect}
        theme={theme}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    minHeight: MIN_TOUCH,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  prefix: {
    minHeight: MIN_TOUCH,
    minWidth: MIN_TOUCH,
    justifyContent: 'center',
  },
  divider: {
    width: StyleSheet.hairlineWidth,
    alignSelf: 'stretch',
  },
  input: {
    flex: 1,
    minHeight: MIN_TOUCH,
  },
});
