import React from 'react';
import { Dimensions, Platform, ScrollView, Switch, Text, View } from 'react-native';
import { act, ReactTestInstance } from 'react-test-renderer';

import {
  AppBar,
  AvatarGroup,
  Chip,
  darkTheme,
  defaultTheme,
  highContrastTheme,
  SectionHeader,
  StepIndicator,
  StickyHeader,
  ToggleSwitch,
} from '../index';

import { render, styleOf } from './helpers';

const window = Dimensions.get('window');
const setFontScale = (fontScale: number) => Dimensions.set({ window: { ...window, fontScale } });
afterEach(() => act(() => Dimensions.set({ window })));

const textNode = (element: React.ReactElement, text: string): ReactTestInstance =>
  render(element)
    .root.findAllByType(Text)
    .find((node) => node.props.children === text)!;

describe('titles that keep their words whole', () => {
  it.each([
    ['AppBar', <AppBar key="a" title="Networking" />, 'Networking', 1],
    ['AppBar', <AppBar key="b" title="Theme and tokens" />, 'Theme and tokens', 3],
    [
      'SectionHeader',
      <SectionHeader key="c" title="Orders" actionLabel="Next page" onActionPress={() => {}} />,
      'Orders',
      1,
    ],
    ['StepIndicator', <StepIndicator key="d" steps={['Address']} currentStep={0} />, 'Address', 1],
    [
      'StepIndicator',
      <StepIndicator key="e" steps={['Pay by card now']} currentStep={0} />,
      'Pay by card now',
      2,
    ],
  ])('%s %#', (_name, element, text, lines) => {
    setFontScale(3.1);
    const { props } = textNode(element, text);
    expect(props.numberOfLines).toBe(lines);
    expect(props.adjustsFontSizeToFit).toBe(true);
    // At least 80% of the size at normal text size.
    expect(props.minimumFontScale * 3.1).toBeCloseTo(0.8);
  });

  it('never shrinks below 80% at a small text size', () => {
    setFontScale(0.8);
    expect(textNode(<AppBar title="Home" />, 'Home').props.minimumFontScale).toBe(0.8);
  });

  it('lets languages without spaces wrap as before', () => {
    const { props } = textNode(<AppBar title="設定と表示" />, '設定と表示');
    expect(props.adjustsFontSizeToFit).toBeUndefined();
    expect(props.numberOfLines).toBeUndefined();
  });
});

describe('AppBar title position', () => {
  const layout = (node: ReactTestInstance, width: number) =>
    act(() => node.props.onLayout({ nativeEvent: { layout: { width } } }));

  it.each([
    [60, 100, 40, 0],
    [100, 0, 0, 100],
    [50, 50, 0, 0],
  ])('evens out sides of %i and %i', (leading, trailing, before, after) => {
    const { root } = render(<AppBar title="T" leading={<View />} trailing={<View />} />);
    const [first, last] = root.findAllByType(View).filter((node) => node.props.onLayout);
    layout(first, leading);
    layout(last, trailing);
    const spacers = root
      .findAllByType(View)
      .map(styleOf)
      .filter((style) => style.flexGrow === 1000);
    expect(spacers.map((style) => style.maxWidth)).toEqual([before, after]);
  });
});

it.each([
  ['light', defaultTheme],
  ['dark', darkTheme],
  ['high contrast', highContrastTheme],
])('outlines Chip and the +N of AvatarGroup (%s)', (_name, theme) => {
  const outline = { borderWidth: 1, borderColor: theme.colors.border };
  expect(theme.colors.border).not.toBe(theme.colors.background);

  const chip = render(<Chip text="tea" theme={theme} />).root.findAllByType(View)[0];
  expect(styleOf(chip)).toMatchObject(outline);

  const group = render(
    <AvatarGroup avatars={[{ initials: 'AL' }, { initials: 'GH' }]} max={1} theme={theme} />,
  );
  const badge = group.root.findAllByType(View).filter((node) => styleOf(node).width === 44);
  expect(badge.map(styleOf)).toContainEqual(expect.objectContaining(outline));
});

it.each([
  ['android', true, defaultTheme.colors.onPrimary],
  ['android', false, defaultTheme.colors.textSecondary],
  ['ios', true, undefined],
] as const)('colours the switch thumb on %s (on: %s)', (os, value, colour) => {
  const replaced = jest.replaceProperty(Platform, 'OS', os);
  const { root } = render(
    <ToggleSwitch label="Wi-Fi" value={value} onValueChange={() => {}} theme={defaultTheme} />,
  );
  expect(root.findByType(Switch).props.thumbColor).toBe(colour);
  replaced.restore();
});

it('lets StickyHeader scroll inside another scrolling view', () => {
  const { root } = render(<StickyHeader header={<Text>Top</Text>}>{null}</StickyHeader>);
  expect(root.findByType(ScrollView).props.nestedScrollEnabled).toBe(true);
});
