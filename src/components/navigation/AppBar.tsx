import React, { useState } from 'react';
import { LayoutChangeEvent, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { SyzygyTheme } from '../../theme';
import { MIN_TOUCH, useTheme } from '../../utils/platform';
import { useWholeWords } from '../../utils/wholeWords';

export interface AppBarProps {
  title: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

export const AppBar: React.FC<AppBarProps> = ({
  title,
  leading,
  trailing,
  style,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const wholeWords = useWholeWords();
  const [leadingWidth, setLeadingWidth] = useState(0);
  const [trailingWidth, setTrailingWidth] = useState(0);
  const measure = (set: (width: number) => void) => (event: LayoutChangeEvent) =>
    set(event.nativeEvent.layout.width);

  return (
    <View
      style={[
        styles.container,
        {
          paddingHorizontal: theme.spacing.sm,
          backgroundColor: theme.colors.surface,
          borderBottomColor: theme.colors.border,
        },
        style,
      ]}
    >
      <View style={leading ? styles.side : null} onLayout={measure(setLeadingWidth)}>
        {leading}
      </View>
      {/* The spacers even out the sides, so the title is centred. They only take room left over. */}
      <View style={[styles.spacer, { maxWidth: Math.max(0, trailingWidth - leadingWidth) }]} />
      <View style={styles.middle}>
        <Text
          {...wholeWords(title)}
          accessibilityRole="header"
          style={[
            styles.title,
            {
              fontSize: theme.typography.body.fontSize,
              fontWeight: theme.typography.headline.fontWeight,
              color: theme.colors.textPrimary,
            },
          ]}
        >
          {title}
        </Text>
      </View>
      <View style={[styles.spacer, { maxWidth: Math.max(0, leadingWidth - trailingWidth) }]} />
      <View
        style={trailing ? [styles.side, styles.trailing] : null}
        onLayout={measure(setTrailingWidth)}
      >
        {trailing}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    minHeight: MIN_TOUCH,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  side: {
    minWidth: MIN_TOUCH,
  },
  trailing: {
    alignItems: 'flex-end',
  },
  spacer: {
    flexGrow: 1000,
  },
  middle: {
    flexGrow: 1,
    flexShrink: 1,
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
  },
});
