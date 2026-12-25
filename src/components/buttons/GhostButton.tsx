import React from 'react';

import { useTheme } from '../../utils/platform';

import { ButtonBase, ButtonBaseProps } from './ButtonBase';

export type GhostButtonProps = ButtonBaseProps;

export const GhostButton: React.FC<GhostButtonProps> = (props) => {
  const theme = useTheme(props.theme);
  return (
    <ButtonBase
      {...props}
      theme={theme}
      background="transparent"
      foreground={theme.colors.primary}
    />
  );
};
