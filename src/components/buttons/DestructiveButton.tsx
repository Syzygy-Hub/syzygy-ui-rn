import React from 'react';

import { useTheme } from '../../utils/platform';

import { ButtonBase, ButtonBaseProps } from './ButtonBase';

export type DestructiveButtonProps = ButtonBaseProps;

export const DestructiveButton: React.FC<DestructiveButtonProps> = (props) => {
  const theme = useTheme(props.theme);
  return (
    <ButtonBase
      {...props}
      theme={theme}
      background={theme.colors.destructive}
      foreground={theme.colors.onDestructive}
    />
  );
};
