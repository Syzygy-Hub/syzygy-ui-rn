import React from 'react';
import { StyleProp, Text, TextStyle } from 'react-native';
import { DateFormatting, SyzygyDateStyle, SyzygyTimestamp } from 'syzygy-foundation-rn';

import { SyzygyTheme, useSyzygyStrings } from '../../theme';
import { SyzygyDateFormatter } from '../../utils/dateFormatter';
import { useTheme } from '../../utils/platform';

export interface FormattedDateTextProps {
  timestamp: SyzygyTimestamp;
  /** Default `medium`. */
  dateStyle?: SyzygyDateStyle;
  /** Default: a `SyzygyDateFormatter` with the device's locale and time zone. */
  formatter?: DateFormatting;
  /** What `relative` counts from. Default: the time of rendering. */
  now?: SyzygyTimestamp;
  style?: StyleProp<TextStyle>;
  theme?: SyzygyTheme;
}

/** A date as text. Relative text is worked out when rendered and does not tick by itself. */
export const FormattedDateText: React.FC<FormattedDateTextProps> = ({
  timestamp,
  dateStyle = 'medium',
  formatter,
  now,
  style,
  theme: themeProp,
}) => {
  const theme = useTheme(themeProp);
  const strings = useSyzygyStrings();

  return (
    <Text style={[theme.typography.body, { color: theme.colors.textPrimary }, style]}>
      {(formatter ?? new SyzygyDateFormatter({ strings })).format(
        timestamp,
        dateStyle,
        now ?? SyzygyTimestamp.now(),
      )}
    </Text>
  );
};
