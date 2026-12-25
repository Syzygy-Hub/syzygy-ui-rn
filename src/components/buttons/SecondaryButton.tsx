import React from 'react';

import { useTheme } from '../../utils/platform';

import { ButtonBase, ButtonBaseProps } from './ButtonBase';

export type SecondaryButtonProps = ButtonBaseProps;

export const SecondaryButton: React.FC<SecondaryButtonProps> = (props) => {
  const theme = useTheme(props.theme);
  return (
    <ButtonBase
      {...props}
      theme={theme}
      background={theme.colors.surfaceTertiary}
      foreground={theme.colors.textPrimary}
      borderColor={theme.colors.border}
    />
  );
};
