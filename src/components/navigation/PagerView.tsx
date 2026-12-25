import React, { useEffect, useRef, useState } from 'react';
import {
  LayoutChangeEvent,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';

import { SyzygyTheme } from '../../theme';
import { useReduceMotion } from '../../utils/platform';

export interface PagerViewProps {
  onPageChange?: (page: number) => void;
  /** Shows this zero-based page and follows changes to it. */
  currentPage?: number;
  /** Start page when `currentPage` is not used. */
  initialPage?: number;
  /** One child per page. Each page is as wide as the pager. */
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

export const PagerView: React.FC<PagerViewProps> = ({
  onPageChange,
  currentPage,
  initialPage = 0,
  children,
  style,
}) => {
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const reduceMotion = useReduceMotion();
  const [width, setWidth] = useState(0);
  const page = useRef(currentPage ?? initialPage);

  const showPage = (animated: boolean) => {
    if (width > 0) {
      scrollRef.current?.scrollTo({ x: page.current * width, animated });
    }
  };

  useEffect(() => {
    if (currentPage == null || currentPage === page.current) return;
    page.current = currentPage;
    showPage(!reduceMotion);
    // Only a new `currentPage` scrolls; size changes are handled by onContentSizeChange.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, layoutMeasurement } = e.nativeEvent;
    const next = Math.round(contentOffset.x / layoutMeasurement.width);
    if (next !== page.current) {
      page.current = next;
      onPageChange?.(next);
    }
  };

  return (
    <ScrollView
      ref={scrollRef}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      onMomentumScrollEnd={handleScroll}
      onLayout={(e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width)}
      // Runs once the pages have their width, which places the start page.
      onContentSizeChange={() => showPage(false)}
      style={[styles.container, style]}
    >
      {React.Children.map(children, (child) => (
        <View style={width > 0 ? { width } : undefined}>{child}</View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
