import React from 'react';
import { AccessibilityInfo, Image, Modal, ScrollView, Text, TextInput } from 'react-native';
import { act } from 'react-test-renderer';

import { PrimaryButton } from '../components/buttons/PrimaryButton';
import { LazyImageView } from '../components/display/LazyImageView';
import { CircularProgress } from '../components/feedback/CircularProgress';
import { ConfirmDialog } from '../components/feedback/ConfirmDialog';
import { Snackbar } from '../components/feedback/Snackbar';
import { Dropdown } from '../components/inputs/Dropdown';
import { PagerView } from '../components/navigation/PagerView';
import { SideMenu } from '../components/navigation/SideMenu';
import { ActionSheet } from '../components/overlay/ActionSheet';
import { BottomSheet } from '../components/overlay/BottomSheet';
import { ModalDialog } from '../components/overlay/ModalDialog';
import { defaultColors, SyzygyThemeProvider } from '../theme';

import { byTestID, render, styleOf, texts, update } from './helpers';

const overlays: [string, (close: () => void) => React.ReactElement][] = [
  [
    'ModalDialog',
    (close) => (
      <ModalDialog visible onDismiss={close}>
        <Text>Body</Text>
      </ModalDialog>
    ),
  ],
  [
    'BottomSheet',
    (close) => (
      <BottomSheet visible onDismiss={close}>
        <Text>Body</Text>
      </BottomSheet>
    ),
  ],
  [
    'ActionSheet',
    (close) => (
      <ActionSheet visible onClose={close} actions={[{ label: 'A', onPress: () => {} }]} />
    ),
  ],
  [
    'SideMenu',
    (close) => (
      <SideMenu isOpen onClose={close}>
        <Text>Body</Text>
      </SideMenu>
    ),
  ],
];

describe.each(overlays)('%s', (_name, element) => {
  it('has a translucent scrim behind the content, which stays opaque', () => {
    const tree = render(element(() => {}));
    const scrim = byTestID(tree, 'syzygy-scrim')[0];
    expect(styleOf(scrim).backgroundColor).toBe('rgba(0,0,0,0.4)');
    // The content is not inside the scrim.
    expect(scrim.findAll((n) => n.type === ('Text' as never))).toHaveLength(0);
    for (const node of tree.root.findAll((n) => typeof n.type === 'string')) {
      expect(styleOf(node).opacity ?? 1).not.toBe(0.4);
    }
  });

  it('closes from the scrim and the back button', () => {
    const close = jest.fn();
    const tree = render(element(close));
    const scrim = tree.root.findAll(
      (n) => n.props.testID === 'syzygy-scrim' && typeof n.props.onPress === 'function',
    )[0];
    act(() => scrim.props.onPress());
    act(() => tree.root.findByType(Modal).props.onRequestClose());
    expect(close).toHaveBeenCalledTimes(2);
  });

  it('skips its animation when reduce motion is on', async () => {
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValueOnce(true);
    const tree = render(element(() => {}));
    await act(async () => {});
    expect(tree.root.findByType(Modal).props.animationType).toBe('none');
  });
});

describe('ConfirmDialog', () => {
  it('uses the provider strings, and props win over them', () => {
    const tree = render(
      <SyzygyThemeProvider strings={{ confirm: 'Ja', cancel: 'Nein' }}>
        <ConfirmDialog visible title="T" onConfirm={() => {}} onCancel={() => {}} />
        <ConfirmDialog
          visible
          title="T"
          confirmLabel="Los"
          onConfirm={() => {}}
          onCancel={() => {}}
        />
      </SyzygyThemeProvider>,
    );
    expect(texts(tree)).toContain('"Ja"');
    expect(texts(tree)).toContain('"Nein"');
    expect(texts(tree)).toContain('"Los"');
  });
});

describe('disabled button', () => {
  it('has a label that differs from its background', () => {
    const tree = render(<PrimaryButton title="Go" onPress={() => {}} disabled />);
    const button = tree.root.find(
      (n) => typeof n.type === 'string' && n.props.accessibilityRole === 'button',
    );
    expect(styleOf(button).backgroundColor).toBe(defaultColors.surfaceTertiary);
    expect(styleOf(button.findByType('Text' as never)).color).toBe(defaultColors.textTertiary);
    expect(button.props.accessibilityState).toMatchObject({ disabled: true });
  });
});

describe('Dropdown', () => {
  const open = (searchable: boolean) => {
    const onSelectionChange = jest.fn();
    const tree = render(
      <Dropdown
        label="Country"
        selection="India"
        options={['India', 'Japan']}
        optionTitle={(o) => o}
        onSelectionChange={onSelectionChange}
        searchable={searchable}
      />,
    );
    return { tree, onSelectionChange };
  };
  const press = (tree: ReturnType<typeof render>, label: string) => {
    const touchable = tree.root
      .findAll((n) => typeof n.props.onPress === 'function')
      .find((n) => n.findAll((c) => c.props.children === label).length > 0)!;
    act(() => touchable.props.onPress());
  };

  it('selects an option', () => {
    const { tree, onSelectionChange } = open(false);
    press(tree, 'India');
    press(tree, 'Japan');
    expect(onSelectionChange).toHaveBeenCalledWith('Japan');
  });

  it('filters when searchable', () => {
    const { tree } = open(true);
    press(tree, 'India');
    act(() => tree.root.findByType(TextInput).props.onChangeText('jap'));
    const modal = tree.root.findByType(Modal);
    expect(modal.findAll((n) => n.props.children === 'India')).toHaveLength(0);
    expect(modal.findAll((n) => n.props.children === 'Japan').length).toBeGreaterThan(0);
  });
});

describe('Snackbar', () => {
  it('dismisses on time even when the parent keeps rendering', () => {
    jest.useFakeTimers();
    const dismiss = jest.fn();
    const element = () => <Snackbar message="m" isVisible onDismiss={() => dismiss()} />;
    const tree = render(element());
    for (let i = 0; i < 3; i += 1) {
      act(() => jest.advanceTimersByTime(1000));
      update(tree, element());
    }
    expect(dismiss).toHaveBeenCalledTimes(1);
    jest.useRealTimers();
  });
});

describe('LazyImageView', () => {
  it('tries again when the URL changes after a failure', () => {
    const tree = render(<LazyImageView uri="https://example.test/a" />);
    act(() => tree.root.findByType(Image).props.onError());
    expect(tree.root.findAllByType(Image)).toHaveLength(0);
    update(tree, <LazyImageView uri="https://example.test/b" />);
    expect(tree.root.findByType(Image).props.source).toEqual({ uri: 'https://example.test/b' });
  });

  it('is hidden from screen readers unless described', () => {
    const tree = render(<LazyImageView uri="https://example.test/a" />);
    expect(tree.root.findByType(Image).props.accessible).toBe(false);
    update(tree, <LazyImageView uri="https://example.test/a" accessibilityLabel="Cat" />);
    expect(tree.root.findByType(Image).props.accessible).toBe(true);
  });
});

describe('CircularProgress', () => {
  const rotation = (tree: ReturnType<typeof render>, side: string) =>
    byTestID(tree, `syzygy-progress-${side}`).map(
      (node) => (styleOf(node).transform as { rotate: string }[])[0].rotate,
    );

  it.each([
    [0, [], []],
    [0.25, ['90deg'], []],
    [0.5, ['180deg'], []],
    [0.75, ['180deg'], ['90deg']],
    [1, ['180deg'], ['180deg']],
  ])('draws %s of the ring', (progress, right, left) => {
    const tree = render(<CircularProgress progress={progress} />);
    expect(rotation(tree, 'right')).toEqual(right);
    expect(rotation(tree, 'left')).toEqual(left);
  });
});

describe('PagerView', () => {
  const pager = (tree: ReturnType<typeof render>) => tree.root.findByType(ScrollView);
  const layout = (tree: ReturnType<typeof render>) =>
    act(() => pager(tree).props.onLayout({ nativeEvent: { layout: { width: 300 } } }));

  it.each([
    ['currentPage', { currentPage: 2 }],
    ['initialPage', { initialPage: 2 }],
  ])('starts on %s once it has a size', (_name, props) => {
    const tree = render(
      <PagerView {...props}>
        <Text>1</Text>
        <Text>2</Text>
        <Text>3</Text>
      </PagerView>,
    );
    const scrollTo = jest.fn();
    pager(tree).instance.scrollTo = scrollTo;
    layout(tree);
    act(() => pager(tree).props.onContentSizeChange(900, 100));
    expect(scrollTo).toHaveBeenLastCalledWith({ x: 600, animated: false });
  });

  it('reports swipes but not its own scrolling', () => {
    const onPageChange = jest.fn();
    const tree = render(
      <PagerView currentPage={1} onPageChange={onPageChange}>
        <Text>1</Text>
        <Text>2</Text>
      </PagerView>,
    );
    const end = (x: number) =>
      act(() =>
        pager(tree).props.onMomentumScrollEnd({
          nativeEvent: { contentOffset: { x }, layoutMeasurement: { width: 300 } },
        }),
      );
    end(300);
    expect(onPageChange).not.toHaveBeenCalled();
    end(0);
    expect(onPageChange).toHaveBeenCalledWith(0);
  });
});
