import React from 'react';

import { useTheme } from '../../utils/platform';

import { ButtonBase, ButtonBaseProps } from './ButtonBase';

export type PrimaryButtonProps = ButtonBaseProps;

export const PrimaryButton: React.FC<PrimaryButtonProps> = (props) => {
  const theme = useTheme(props.theme);
  return (
    <ButtonBase
      {...props}
      theme={theme}
      background={theme.colors.primary}
      foreground={theme.colors.onPrimary}
    />
  );
};
