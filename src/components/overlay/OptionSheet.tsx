import React, { useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput as RNTextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import { MIN_TOUCH, useReduceMotion } from '../../utils/platform';

import { Scrim } from './Scrim';

interface Props<T> {
  visible: boolean;
  onClose: () => void;
  options: T[];
  optionTitle: (option: T) => string;
  isSelected: (option: T) => boolean;
  onSelect: (option: T) => void;
  searchable?: boolean;
  searchPlaceholder?: string;
  theme: SyzygyTheme;
}

/** The option list used by `Dropdown` and `PhoneInput`. Not exported from the package. */
export function OptionSheet<T>({
  visible,
  onClose,
  options,
  optionTitle,
  isSelected,
  onSelect,
  searchable = false,
  searchPlaceholder,
  theme,
}: Props<T>) {
  const strings = useSyzygyStrings();
  const reduceMotion = useReduceMotion();
  const [query, setQuery] = useState('');
  const hint = searchPlaceholder ?? strings.searchOptionsPlaceholder;

  const needle = query.trim().toLowerCase();
  const filtered = needle
    ? options.filter((option) => optionTitle(option).toLowerCase().includes(needle))
    : options;

  const close = () => {
    setQuery('');
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType={reduceMotion ? 'none' : 'fade'}
      onRequestClose={close}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.frame}
      >
        <Scrim theme={theme} onPress={close} />
        <View
          accessibilityViewIsModal
          onAccessibilityEscape={close}
          style={[
            styles.sheet,
            {
              borderTopLeftRadius: theme.radius.lg,
              borderTopRightRadius: theme.radius.lg,
              paddingTop: theme.spacing.sm,
              paddingBottom: Platform.OS === 'ios' ? theme.spacing.xl : theme.spacing.sm,
              backgroundColor: theme.colors.surface,
            },
          ]}
        >
          {searchable ? (
            <RNTextInput
              value={query}
              onChangeText={setQuery}
              placeholder={hint}
              placeholderTextColor={theme.colors.textSecondary}
              autoCorrect={false}
              autoCapitalize="none"
              accessibilityLabel={hint}
              style={[
                styles.search,
                {
                  borderRadius: theme.radius.md,
                  paddingHorizontal: theme.spacing.md,
                  marginHorizontal: theme.spacing.md,
                  marginBottom: theme.spacing.xs,
                  color: theme.colors.textPrimary,
                  borderColor: theme.colors.border,
                  backgroundColor: theme.colors.background,
                },
              ]}
            />
          ) : null}
          <FlatList
            data={filtered}
            keyExtractor={(item, index) => `${optionTitle(item)}-${index}`}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => {
              const selected = isSelected(item);
              return (
                <TouchableOpacity
                  onPress={() => {
                    onSelect(item);
                    close();
                  }}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  style={[styles.option, { paddingHorizontal: theme.spacing.md }]}
                >
                  <Text
                    style={[
                      theme.typography.callout,
                      { color: selected ? theme.colors.primary : theme.colors.textPrimary },
                    ]}
                  >
                    {optionTitle(item)}
                  </Text>
                </TouchableOpacity>
              );
            }}
            ListEmptyComponent={
              <Text
                style={[
                  theme.typography.footnote,
                  styles.empty,
                  { paddingVertical: theme.spacing.lg, color: theme.colors.textSecondary },
                ]}
              >
                {strings.noMatches}
              </Text>
            }
          />
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  frame: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    maxHeight: '60%',
  },
  search: {
    minHeight: MIN_TOUCH,
    borderWidth: 1,
  },
  option: {
    minHeight: MIN_TOUCH,
    justifyContent: 'center',
  },
  empty: {
    textAlign: 'center',
  },
});
