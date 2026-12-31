import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';

import { SyzygyTheme } from '../../theme';

import { ErrorStateLayout } from './ErrorStateLayout';

export interface ErrorStateViewProps {
  title: string;
  subtitle?: string;
  retryLabel?: string;
  onRetryPress: () => void;
  style?: StyleProp<ViewStyle>;
  theme?: SyzygyTheme;
}

export const ErrorStateView: React.FC<ErrorStateViewProps> = (props) => (
  <ErrorStateLayout {...props} />
);
