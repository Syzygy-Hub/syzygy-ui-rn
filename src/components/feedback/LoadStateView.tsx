import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { isRetryable, LoadState } from 'syzygy-foundation-rn';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import { addedStrings } from '../../theme/SyzygyStrings';
import { SecondaryButton } from '../buttons/SecondaryButton';

import { EmptyStateView } from './EmptyStateView';
import { InlineAlert } from './InlineAlert';
import { LoadingView } from './LoadingView';
import { SyzygyErrorStateView } from './SyzygyErrorStateView';

export interface LoadStateViewProps<T> {
  state: LoadState<T>;
  /** Offered by the error view when the error is retryable. */
  retry?: () => void;
  content: (value: T) => React.ReactNode;
  /** Default: "Nothing here yet". */
  emptyTitle?: string;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

/** Shows the view that matches a Foundation `LoadState`. A value stays on screen. */
export function LoadStateView<T>({
  state,
  retry,
  content,
  emptyTitle,
  style,
  theme,
}: LoadStateViewProps<T>): React.JSX.Element {
  const strings = useSyzygyStrings();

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
  return (
    <View style={[styles.content, style]}>
      {state.status === 'failed' ? (
        <>
          <InlineAlert variant="error" message={state.error.message} theme={theme} />
          {retry && isRetryable(state.error) ? (
            <SecondaryButton title={strings.retry} onPress={retry} theme={theme} />
          ) : null}
        </>
      ) : null}
      {content(state.value)}
    </View>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, flexShrink: 1 },
});
