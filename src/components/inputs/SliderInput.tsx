import React, { useRef, useState } from 'react';
import {
  AccessibilityActionEvent,
  GestureResponderEvent,
  LayoutChangeEvent,
  PanResponder,
  PanResponderGestureState,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';

import { SyzygyTheme } from '../../theme';
import { MIN_TOUCH, useTheme } from '../../utils/platform';

export interface SliderInputProps {
  label: string;
  value: number;
  onValueChange: (value: number) => void;
  minimumValue?: number;
  maximumValue?: number;
  /** Amount of one screen-reader increment or decrement. Default: a tenth of the range. */
  step?: number;
  /** Text shown beside the label and read out. Default: two decimals. */
  formatValue?: (value: number) => string;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  theme?: SyzygyTheme;
}

export const SliderInput: React.FC<SliderInputProps> = ({
  label,
  value,
  onValueChange,
  minimumValue = 0,
  maximumValue = 1,
  step,
  formatValue = (v) => v.toFixed(2),
  style,
  accessibilityLabel,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const [trackWidth, setTrackWidth] = useState(0);

  const range = maximumValue - minimumValue;
  const clamp = (v: number) => Math.min(maximumValue, Math.max(minimumValue, v));
  const ratio = range > 0 ? (clamp(value) - minimumValue) / range : 0;
  const increment = step ?? range / 10;

  // The pan responder is created once, so it reads the latest props through a ref.
  const latest = useRef({ trackWidth, minimumValue, range, onValueChange });
  latest.current = { trackWidth, minimumValue, range, onValueChange };
  const startX = useRef(0);

  const updateFrom = (x: number) => {
    const {
      trackWidth: width,
      minimumValue: min,
      range: span,
      onValueChange: emit,
    } = latest.current;
    if (width <= 0) return;
    emit(min + Math.min(1, Math.max(0, x / width)) * span);
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      // Keep the drag when the slider sits inside a scroll view.
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (event: GestureResponderEvent) => {
        startX.current = event.nativeEvent.locationX;
        updateFrom(startX.current);
      },
      onPanResponderMove: (_event: GestureResponderEvent, gesture: PanResponderGestureState) =>
        updateFrom(startX.current + gesture.dx),
    }),
  ).current;

  const handleAction = (event: AccessibilityActionEvent) => {
    const direction = event.nativeEvent.actionName === 'increment' ? 1 : -1;
    onValueChange(clamp(value + direction * increment));
  };

  return (
    <View style={style}>
      <View style={[styles.header, { marginBottom: theme.spacing.xs }]}>
        <Text style={[theme.typography.footnote, { color: theme.colors.textPrimary }]}>
          {label}
        </Text>
        <Text style={[theme.typography.footnote, { color: theme.colors.textSecondary }]}>
          {formatValue(value)}
        </Text>
      </View>
      <View
        testID="syzygy-slider"
        onLayout={(e: LayoutChangeEvent) => setTrackWidth(e.nativeEvent.layout.width)}
        {...panResponder.panHandlers}
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityValue={{
          min: 0,
          max: 100,
          now: Math.round(ratio * 100),
          text: formatValue(value),
        }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={handleAction}
        style={styles.touchArea}
      >
        {/* Children take no touches, so locationX is always relative to the track. */}
        <View
          pointerEvents="none"
          style={[
            styles.track,
            { borderRadius: theme.radius.full, backgroundColor: theme.colors.border },
          ]}
        >
          <View
            testID="syzygy-slider-fill"
            style={[
              styles.fill,
              {
                width: `${ratio * 100}%`,
                borderRadius: theme.radius.full,
                backgroundColor: theme.colors.primary,
              },
            ]}
          />
          <View
            style={[
              styles.thumb,
              { left: `${ratio * 100}%`, backgroundColor: theme.colors.primary },
            ]}
          />
        </View>
      </View>
    </View>
  );
};

const TRACK_HEIGHT = 4;
const THUMB_SIZE = 24;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  touchArea: {
    minHeight: MIN_TOUCH,
    justifyContent: 'center',
  },
  track: {
    height: TRACK_HEIGHT,
    justifyContent: 'center',
  },
  fill: {
    height: TRACK_HEIGHT,
    position: 'absolute',
    left: 0,
  },
  thumb: {
    position: 'absolute',
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    marginLeft: -THUMB_SIZE / 2,
  },
});
