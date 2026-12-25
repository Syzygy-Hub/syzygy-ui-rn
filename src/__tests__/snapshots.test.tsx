import React from 'react';
import { Text } from 'react-native';

import { Badge } from '../components/badges/Badge';
import { PrimaryButton } from '../components/buttons/PrimaryButton';
import { SecondaryButton } from '../components/buttons/SecondaryButton';
import { CardView } from '../components/cards/CardView';
import { CircularProgress } from '../components/feedback/CircularProgress';
import { ConfirmDialog } from '../components/feedback/ConfirmDialog';
import { Snackbar } from '../components/feedback/Snackbar';
import { OTPInput } from '../components/inputs/OTPInput';
import { SegmentedControl } from '../components/inputs/SegmentedControl';
import { SliderInput } from '../components/inputs/SliderInput';
import { TextInput } from '../components/inputs/TextInput';
import { TabBar } from '../components/navigation/TabBar';
import { BottomSheet } from '../components/overlay/BottomSheet';
import { darkTheme, defaultTheme, SyzygyThemeProvider } from '../theme';

import { render } from './helpers';

const noop = () => {};

const components: [string, React.ReactElement][] = [
  ['PrimaryButton', <PrimaryButton key="a" title="Continue" onPress={noop} />],
  ['PrimaryButton disabled', <PrimaryButton key="b" title="Continue" onPress={noop} disabled />],
  ['SecondaryButton', <SecondaryButton key="c" title="Cancel" onPress={noop} />],
  ['TextInput', <TextInput key="d" label="Email" value="a@b.c" error="Required" />],
  ['SliderInput', <SliderInput key="e" label="Volume" value={0.5} onValueChange={noop} />],
  ['OTPInput', <OTPInput key="f" code="12" onCodeChange={noop} />],
  ['Badge', <Badge key="g" text="New" />],
  [
    'SegmentedControl multiSelect',
    <SegmentedControl
      key="n"
      multiSelect
      options={['Day', 'Week']}
      selection={['Week']}
      optionTitle={(o) => o}
      onSelectionChange={noop}
    />,
  ],
  [
    'CardView',
    <CardView key="h">
      <Text>Card</Text>
    </CardView>,
  ],
  [
    'ConfirmDialog',
    <ConfirmDialog key="i" visible title="Delete?" onConfirm={noop} onCancel={noop} />,
  ],
  [
    'BottomSheet',
    <BottomSheet key="j" visible onDismiss={noop}>
      <Text>Sheet</Text>
    </BottomSheet>,
  ],
  ['Snackbar', <Snackbar key="k" message="Saved" actionLabel="Undo" isVisible onDismiss={noop} />],
  ['CircularProgress', <CircularProgress key="l" progress={0.75} />],
  [
    'TabBar',
    <TabBar
      key="m"
      items={[{ tag: 1, label: 'Home', icon: null }]}
      selection={1}
      onSelectionChange={noop}
    />,
  ],
];

describe.each([
  ['light', defaultTheme],
  ['dark', darkTheme],
])('%s snapshots', (_name, theme) => {
  it.each(components)('%s', (_component, element) => {
    const tree = render(<SyzygyThemeProvider theme={theme}>{element}</SyzygyThemeProvider>);
    expect(tree.toJSON()).toMatchSnapshot();
  });
});
