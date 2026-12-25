import React, { useEffect, useRef } from 'react';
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
import { MIN_TOUCH, useTheme } from '../../utils/platform';

export interface SearchInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  debounceMs?: number;
  /**
   * Called once per distinct text, after `debounceMs` without typing. `signal` is aborted when a
   * newer search starts, so a slow earlier request can be dropped.
   */
  onSearchTextChanged?: (text: string, signal?: AbortSignal) => void;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  theme?: SyzygyTheme;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  value,
  onChangeText,
  placeholder,
  debounceMs = 300,
  onSearchTextChanged,
  style,
  accessibilityLabel,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const strings = useSyzygyStrings();
  const hint = placeholder ?? strings.search;

  // Read through a ref so that a new callback identity does not restart the search.
  const search = useRef(onSearchTextChanged);
  search.current = onSearchTextChanged;
  const lastSearched = useRef('');
  const controller = useRef<AbortController | undefined>(undefined);

  useEffect(() => {
    if (value === lastSearched.current) return undefined;
    const timer = setTimeout(() => {
      lastSearched.current = value;
      controller.current?.abort();
      controller.current =
        typeof AbortController === 'undefined' ? undefined : new AbortController();
      search.current?.(value, controller.current?.signal);
    }, debounceMs);
    return () => clearTimeout(timer);
  }, [value, debounceMs]);

  useEffect(() => () => controller.current?.abort(), []);

  return (
    <View
      style={[
        styles.container,
        {
          borderRadius: theme.radius.md,
          paddingHorizontal: theme.spacing.sm,
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
        },
        style,
      ]}
    >
      <Text
        accessibilityElementsHidden
        importantForAccessibility="no"
        style={{ color: theme.colors.textSecondary }}
      >
        {'\u{1F50D}'}
      </Text>
      <RNTextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={hint}
        placeholderTextColor={theme.colors.textSecondary}
        accessibilityLabel={accessibilityLabel ?? hint}
        accessibilityRole="search"
        returnKeyType="search"
        style={[
          styles.input,
          {
            marginLeft: theme.spacing.xs,
            fontSize: theme.typography.callout.fontSize,
            color: theme.colors.textPrimary,
          },
        ]}
      />
      {value.length > 0 ? (
        <TouchableOpacity
          onPress={() => onChangeText('')}
          accessibilityRole="button"
          accessibilityLabel={strings.clearSearch}
          style={styles.clear}
        >
          <Text style={{ color: theme.colors.textSecondary }}>{'✕'}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    minHeight: MIN_TOUCH,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  input: {
    flex: 1,
    minHeight: MIN_TOUCH,
  },
  clear: {
    minWidth: MIN_TOUCH,
    minHeight: MIN_TOUCH,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
