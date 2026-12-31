import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { isRetryable, SyzygyError } from 'syzygy-foundation-rn';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import { addedStrings } from '../../theme/addedStrings';

import { ErrorStateLayout } from './ErrorStateLayout';

export interface SyzygyErrorStateViewProps {
  error: SyzygyError;
  /** The retry button shows only when this is given and the error is retryable. */
  onRetryPress?: () => void;
  retryLabel?: string;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

/** A full error state for a Foundation `SyzygyError`: its message under a standard title. */
export const SyzygyErrorStateView: React.FC<SyzygyErrorStateViewProps> = ({
  error,
  onRetryPress,
  ...rest
}) => {
  const strings = useSyzygyStrings();

  return (
    <ErrorStateLayout
      {...rest}
      title={strings.somethingWentWrong ?? addedStrings.somethingWentWrong}
      subtitle={error.message}
      onRetryPress={isRetryable(error) ? onRetryPress : undefined}
    />
  );
};
