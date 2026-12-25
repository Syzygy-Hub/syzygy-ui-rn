import React from 'react';
import { StyleProp, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import { MIN_TOUCH, useTheme } from '../../utils/platform';

export interface StarRatingViewProps {
  rating: number;
  maxRating?: number;
  /** Makes the stars tappable. Without it the rating is read-only. */
  onRatingChanged?: (rating: number) => void;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

export const StarRatingView: React.FC<StarRatingViewProps> = ({
  rating,
  maxRating = 5,
  onRatingChanged,
  style,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const strings = useSyzygyStrings();
  const stars = Array.from({ length: maxRating }, (_, i) => i + 1);

  return (
    <View
      style={[styles.container, style]}
      accessible={!onRatingChanged}
      accessibilityLabel={strings.ratingOutOf(rating, maxRating)}
    >
      {stars.map((star) => {
        const filled = star <= rating;
        const glyph = filled ? '★' : '☆';
        const color = filled ? theme.colors.warning : theme.colors.textSecondary;

        if (!onRatingChanged) {
          return (
            <Text key={star} style={[styles.starText, { color }]}>
              {glyph}
            </Text>
          );
        }
        return (
          <TouchableOpacity
            key={star}
            onPress={() => onRatingChanged(star)}
            accessibilityRole="button"
            accessibilityState={{ selected: star === rating }}
            accessibilityLabel={strings.stars(star)}
            style={styles.star}
          >
            <Text style={[styles.starText, { color }]}>{glyph}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
  star: {
    minWidth: MIN_TOUCH,
    minHeight: MIN_TOUCH,
    alignItems: 'center',
    justifyContent: 'center',
  },
  starText: {
    fontSize: 20,
  },
});
