import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import type { LoadState, Page } from 'syzygy-foundation-rn';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import { addedStrings } from '../../theme/SyzygyStrings';
import { useTheme } from '../../utils/platform';
import { SecondaryButton } from '../buttons/SecondaryButton';
import { EmptyStateView } from '../feedback/EmptyStateView';
import { InlineAlert } from '../feedback/InlineAlert';
import { LoadingView } from '../feedback/LoadingView';
import { SyzygyErrorStateView } from '../feedback/SyzygyErrorStateView';

export interface PagedListProps<T> {
  state: LoadState<Page<T>>;
  /** Asks for the page after `state`'s. Join it on with Foundation `appendPage`. */
  loadNext: () => void;
  /** Tries the failed load again. */
  retry: () => void;
  row: (item: T, index: number) => React.ReactElement;
  /** Default: the position. */
  keyExtractor?: (item: T, index: number) => string;
  /** Default: "Nothing here yet". */
  emptyTitle?: string;
  /** Whether the pull-to-refresh spinner shows. */
  refreshing?: boolean;
  /** Turns on pull to refresh, while there are rows on screen. */
  onRefresh?: () => void;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

const VIEWABILITY = { itemVisiblePercentThreshold: 1 };

/** A list that asks for the next page when its last row appears. */
export function PagedList<T>({
  state,
  loadNext,
  retry,
  row,
  keyExtractor,
  emptyTitle,
  refreshing = false,
  onRefresh,
  style,
  theme: themeProp,
}: PagedListProps<T>): React.JSX.Element {
  const theme = useTheme(themeProp);
  const strings = useSyzygyStrings();
  const [lastSeen, setLastSeen] = useState(-1);
  const asked = useRef<Page<T> | null>(null);
  // FlatList does not allow this callback to change.
  const [onViewableItemsChanged] = useState(
    () =>
      ({ viewableItems }: { viewableItems: ReadonlyArray<{ index?: number | null }> }) =>
        setLastSeen(viewableItems.reduce((last, item) => Math.max(last, item.index ?? -1), -1)),
  );

  // The list is not on screen, so what it showed before says nothing about the next one.
  if (state.value === undefined && lastSeen !== -1) {
    setLastSeen(-1);
  }

  useEffect(() => {
    if (state.status === 'failed') asked.current = null;
    if (state.status !== 'loaded' || asked.current === state.value) return;
    if (state.value.hasNextPage && lastSeen === state.value.items.length - 1) {
      asked.current = state.value;
      loadNext();
    }
  }, [state, lastSeen, loadNext]);

  if (state.status === 'empty') {
    return (
      <EmptyStateView
        title={emptyTitle ?? strings.emptyTitle ?? addedStrings.emptyTitle}
        subtitle={strings.emptyBody ?? addedStrings.emptyBody}
        style={style}
        theme={theme}
      />
    );
  }
  if (state.value === undefined) {
    return state.status === 'failed' ? (
      <SyzygyErrorStateView error={state.error} onRetryPress={retry} style={style} theme={theme} />
    ) : (
      <LoadingView style={style} theme={theme} />
    );
  }

  const footer =
    state.status === 'loading' ? (
      <ActivityIndicator
        accessibilityLabel={strings.loading}
        color={theme.colors.primary}
        style={{ padding: theme.spacing.md }}
      />
    ) : state.status === 'failed' ? (
      <View style={[styles.footer, { padding: theme.spacing.md, gap: theme.spacing.sm }]}>
        <InlineAlert variant="error" message={state.error.message} theme={theme} />
        <SecondaryButton title={strings.retry} onPress={retry} theme={theme} />
      </View>
    ) : undefined;

  return (
    <FlatList
      data={state.value.items}
      renderItem={({ item, index }) => row(item, index)}
      keyExtractor={keyExtractor ?? ((_item, index) => String(index))}
      onViewableItemsChanged={onViewableItemsChanged}
      viewabilityConfig={VIEWABILITY}
      ListFooterComponent={footer}
      refreshControl={
        onRefresh ? (
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.colors.primary}
            colors={[theme.colors.primary]}
            progressBackgroundColor={theme.colors.surface}
          />
        ) : undefined
      }
      style={style}
    />
  );
}

const styles = StyleSheet.create({
  footer: { alignItems: 'stretch' },
});
