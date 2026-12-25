import React from 'react';
import { Text } from 'react-native';

import { Badge } from '../components/badges/Badge';
import { DestructiveButton } from '../components/buttons/DestructiveButton';
import { FloatingActionButton } from '../components/buttons/FloatingActionButton';
import { GhostButton } from '../components/buttons/GhostButton';
import { IconButton } from '../components/buttons/IconButton';
import { PrimaryButton } from '../components/buttons/PrimaryButton';
import { SecondaryButton } from '../components/buttons/SecondaryButton';
import { CardView } from '../components/cards/CardView';
import { Accordion } from '../components/display/Accordion';
import { Avatar } from '../components/display/Avatar';
import { AvatarGroup } from '../components/display/AvatarGroup';
import { Chip } from '../components/display/Chip';
import { ColorSwatch } from '../components/display/ColorSwatch';
import { CountBadge } from '../components/display/CountBadge';
import { DividerLine } from '../components/display/DividerLine';
import { LazyImageView } from '../components/display/LazyImageView';
import { ListRow } from '../components/display/ListRow';
import { PageControl } from '../components/display/PageControl';
import { SectionHeader } from '../components/display/SectionHeader';
import { StarRatingView } from '../components/display/StarRatingView';
import { StatsCard } from '../components/display/StatsCard';
import { Timeline } from '../components/display/Timeline';
import { CircularProgress } from '../components/feedback/CircularProgress';
import { ConfirmDialog } from '../components/feedback/ConfirmDialog';
import { EmptyStateView } from '../components/feedback/EmptyStateView';
import { ErrorStateView } from '../components/feedback/ErrorStateView';
import { InlineAlert } from '../components/feedback/InlineAlert';
import { LoadingView } from '../components/feedback/LoadingView';
import { NetworkStatusBanner } from '../components/feedback/NetworkStatusBanner';
import { ProgressBar } from '../components/feedback/ProgressBar';
import { PullToRefresh } from '../components/feedback/PullToRefresh';
import { SkeletonView } from '../components/feedback/SkeletonView';
import { Snackbar } from '../components/feedback/Snackbar';
import { ToastView } from '../components/feedback/ToastView';
import { CheckboxInput } from '../components/inputs/CheckboxInput';
import { CurrencyInput } from '../components/inputs/CurrencyInput';
import { DatePickerField } from '../components/inputs/DatePickerField';
import { Dropdown } from '../components/inputs/Dropdown';
import { FormField } from '../components/inputs/FormField';
import { OTPInput } from '../components/inputs/OTPInput';
import { PasswordStrengthIndicator } from '../components/inputs/PasswordStrengthIndicator';
import { PhoneInput } from '../components/inputs/PhoneInput';
import { QuantityStepper } from '../components/inputs/QuantityStepper';
import { RadioButtonInput } from '../components/inputs/RadioButtonInput';
import { SearchInput } from '../components/inputs/SearchInput';
import { SecureInput } from '../components/inputs/SecureInput';
import { SegmentedControl } from '../components/inputs/SegmentedControl';
import { SliderInput } from '../components/inputs/SliderInput';
import { TagInput } from '../components/inputs/TagInput';
import { TextArea } from '../components/inputs/TextArea';
import { TextInput } from '../components/inputs/TextInput';
import { TimePickerField } from '../components/inputs/TimePickerField';
import { ToggleSwitch } from '../components/inputs/ToggleSwitch';
import { AdaptiveStack } from '../components/layout/AdaptiveStack';
import { FlowLayout } from '../components/layout/FlowLayout';
import { KeyboardAvoidingScrollView } from '../components/layout/KeyboardAvoidingScrollView';
import { LabeledDivider } from '../components/layout/LabeledDivider';
import { SafeAreaWrapper } from '../components/layout/SafeAreaWrapper';
import { StickyHeader } from '../components/layout/StickyHeader';
import { AppBar } from '../components/navigation/AppBar';
import { BackButton } from '../components/navigation/BackButton';
import { Breadcrumbs } from '../components/navigation/Breadcrumbs';
import { FloatingTabBar } from '../components/navigation/FloatingTabBar';
import { PagerView } from '../components/navigation/PagerView';
import { SideMenu } from '../components/navigation/SideMenu';
import { StepIndicator } from '../components/navigation/StepIndicator';
import { TabBar } from '../components/navigation/TabBar';
import { ActionSheet } from '../components/overlay/ActionSheet';
import { BottomSheet } from '../components/overlay/BottomSheet';
import { ModalDialog } from '../components/overlay/ModalDialog';
import { Popover } from '../components/overlay/Popover';
import { Tooltip } from '../components/overlay/Tooltip';
import {
  SyzygyThemeProvider,
  SyzygyThemeOverride,
  useSyzygyTheme,
  defaultTheme,
  darkTheme,
} from '../theme';

import { render } from './helpers';

describe('component smoke tests', () => {
  it('renders PrimaryButton', () => {
    const tree = render(<PrimaryButton title="Continue" onPress={() => {}} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders SecondaryButton', () => {
    const tree = render(<SecondaryButton title="Cancel" onPress={() => {}} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders DestructiveButton', () => {
    const tree = render(<DestructiveButton title="Delete" onPress={() => {}} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders GhostButton', () => {
    const tree = render(<GhostButton title="Skip" onPress={() => {}} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders IconButton', () => {
    const tree = render(
      <IconButton icon={<Text>+</Text>} onPress={() => {}} accessibilityLabel="Add" />,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders TextInput', () => {
    const tree = render(<TextInput label="Email" value="" onChangeText={() => {}} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders TextInput with error', () => {
    const tree = render(
      <TextInput label="Email" value="" onChangeText={() => {}} error="Required" />,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders TextInput with maxLength counter', () => {
    const tree = render(
      <TextInput label="Bio" value="Hello" onChangeText={() => {}} maxLength={100} />,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders SecureInput', () => {
    const tree = render(<SecureInput label="Password" value="" onChangeText={() => {}} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders LoadingView', () => {
    const tree = render(<LoadingView message="Loading data" />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders EmptyStateView', () => {
    const tree = render(
      <EmptyStateView
        title="Nothing here"
        subtitle="Try again later"
        ctaLabel="Retry"
        onCtaPress={() => {}}
      />,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders ToastView', () => {
    const tree = render(<ToastView message="Saved!" variant="success" />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders CardView', () => {
    const tree = render(
      <CardView>
        <Text>Card content</Text>
      </CardView>,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders Badge', () => {
    const tree = render(<Badge text="New" variant="primary" />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders BackButton', () => {
    const tree = render(<BackButton onPress={() => {}} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders SearchInput', () => {
    const tree = render(<SearchInput value="" onChangeText={() => {}} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders ToggleSwitch', () => {
    const tree = render(
      <ToggleSwitch label="Notifications" value={true} onValueChange={() => {}} />,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders CheckboxInput', () => {
    const tree = render(
      <CheckboxInput label="Remember me" checked={false} onValueChange={() => {}} />,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders RadioButtonInput', () => {
    const tree = render(<RadioButtonInput label="Option A" selected={true} onPress={() => {}} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders SliderInput', () => {
    const tree = render(<SliderInput label="Volume" value={0.5} onValueChange={() => {}} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders Dropdown', () => {
    const tree = render(
      <Dropdown
        label="Country"
        selection="USA"
        options={['USA', 'Canada']}
        onSelectionChange={() => {}}
        optionTitle={(o) => o}
      />,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders SegmentedControl', () => {
    const tree = render(
      <SegmentedControl
        options={['Day', 'Week']}
        selection="Day"
        onSelectionChange={() => {}}
        optionTitle={(o) => o}
      />,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders QuantityStepper', () => {
    const tree = render(<QuantityStepper value={1} onValueChange={() => {}} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders Avatar', () => {
    const tree = render(<Avatar initials="AK" />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders DividerLine', () => {
    const tree = render(<DividerLine />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders Chip', () => {
    const tree = render(<Chip text="Swift" onRemove={() => {}} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders ListRow', () => {
    const tree = render(<ListRow title="Settings" subtitle="Manage preferences" />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders SectionHeader', () => {
    const tree = render(<SectionHeader title="Recent Activity" />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders LazyImageView', () => {
    const tree = render(<LazyImageView uri={null} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders StarRatingView', () => {
    const tree = render(<StarRatingView rating={3} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders CountBadge', () => {
    const tree = render(<CountBadge count={3} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders ProgressBar', () => {
    const tree = render(<ProgressBar progress={0.5} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders PullToRefresh', () => {
    const tree = render(
      <PullToRefresh refreshing={false} onRefresh={() => {}}>
        <Text>Content</Text>
      </PullToRefresh>,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders ErrorStateView', () => {
    const tree = render(<ErrorStateView title="Something went wrong" onRetryPress={() => {}} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders ModalDialog', () => {
    const tree = render(
      <ModalDialog visible={true} onDismiss={() => {}}>
        <Text>Content</Text>
      </ModalDialog>,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders BottomSheet', () => {
    const tree = render(
      <BottomSheet visible={true} onDismiss={() => {}}>
        <Text>Content</Text>
      </BottomSheet>,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders TabBar', () => {
    const tree = render(
      <TabBar
        items={[{ tag: 'home', icon: <Text>H</Text>, label: 'Home' }]}
        selection="home"
        onSelectionChange={() => {}}
      />,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders AppBar', () => {
    const tree = render(<AppBar title="Settings" />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders PagerView', () => {
    const tree = render(
      <PagerView>
        <Text>Page 1</Text>
      </PagerView>,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders PagerView in controlled mode', () => {
    const tree = render(
      <PagerView currentPage={0}>
        <Text>Page 1</Text>
        <Text>Page 2</Text>
      </PagerView>,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('PagerView does not call onPageChange for programmatic scroll', () => {
    const onPageChange = jest.fn();
    // Render with currentPage in controlled mode. The programmatic-scroll guard
    // (isScrollingProgrammatically ref) must prevent onPageChange from firing
    // when the effect triggers scrollTo — no layout has been measured yet so
    // layoutWidth === 0 and scrollTo is skipped, but onPageChange must still
    // never fire without an actual user swipe.
    const instance = render(
      <PagerView currentPage={0} onPageChange={onPageChange}>
        <Text>Page 1</Text>
        <Text>Page 2</Text>
      </PagerView>,
    );
    expect(instance.toJSON()).toBeTruthy();
    expect(onPageChange).not.toHaveBeenCalled();
  });

  it('renders KeyboardAvoidingScrollView', () => {
    const tree = render(
      <KeyboardAvoidingScrollView>
        <Text>Content</Text>
      </KeyboardAvoidingScrollView>,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders FloatingActionButton', () => {
    const tree = render(<FloatingActionButton icon={<Text>+</Text>} onPress={() => {}} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders TextArea', () => {
    const tree = render(<TextArea label="Bio" value="" onChangeText={() => {}} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders OTPInput', () => {
    const tree = render(<OTPInput code="12" onCodeChange={() => {}} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders TagInput', () => {
    const tree = render(<TagInput tags={['react', 'native']} onTagsChange={() => {}} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders DatePickerField', () => {
    const tree = render(<DatePickerField label="Birthday" date={null} onDateChange={() => {}} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders TimePickerField', () => {
    const tree = render(<TimePickerField label="Reminder" time={null} onTimeChange={() => {}} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders FormField', () => {
    const tree = render(
      <FormField label="Email" helperText="We'll never share it">
        <Text>input</Text>
      </FormField>,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders FormField with error', () => {
    const tree = render(
      <FormField label="Email" error="Required">
        <Text>input</Text>
      </FormField>,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders PasswordStrengthIndicator', () => {
    const tree = render(<PasswordStrengthIndicator password="Sup3r$ecret!" />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders AvatarGroup', () => {
    const tree = render(
      <AvatarGroup
        avatars={[{ initials: 'AK' }, { initials: 'JS' }, { initials: 'TS' }]}
        max={2}
      />,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders StatsCard', () => {
    const tree = render(<StatsCard label="Revenue" value="$12,400" trend="up" trendValue="+12%" />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders SkeletonView', () => {
    const tree = render(<SkeletonView shape="circle" height={40} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders CircularProgress (determinate)', () => {
    const tree = render(<CircularProgress progress={0.5} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders CircularProgress (indeterminate)', () => {
    const tree = render(<CircularProgress />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders InlineAlert', () => {
    const tree = render(<InlineAlert message="Saved successfully" variant="success" />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders Snackbar', () => {
    const tree = render(
      <Snackbar
        message="Undo?"
        actionLabel="Undo"
        isVisible={true}
        onDismiss={() => {}}
        onAction={() => {}}
      />,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders ActionSheet', () => {
    const tree = render(
      <ActionSheet
        visible={true}
        onClose={() => {}}
        actions={[{ label: 'Delete', isDestructive: true, onPress: () => {} }]}
      />,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders Popover', () => {
    const tree = render(
      <Popover trigger={<Text>Open</Text>}>
        <Text>Content</Text>
      </Popover>,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders Tooltip', () => {
    const tree = render(
      <Tooltip label="More info">
        <Text>Hover me</Text>
      </Tooltip>,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders SideMenu', () => {
    const tree = render(
      <SideMenu isOpen={true} onClose={() => {}}>
        <Text>Menu</Text>
      </SideMenu>,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders FloatingTabBar', () => {
    const tree = render(
      <FloatingTabBar
        items={[{ tag: 'home', icon: <Text>H</Text>, label: 'Home' }]}
        selection="home"
        onSelectionChange={() => {}}
      />,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders StepIndicator', () => {
    const tree = render(<StepIndicator steps={['Info', 'Payment', 'Review']} currentStep={1} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders Breadcrumbs', () => {
    const tree = render(
      <Breadcrumbs
        items={[
          { label: 'Home', onPress: () => {} },
          { label: 'Settings', onPress: () => {} },
        ]}
      />,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders AdaptiveStack', () => {
    const tree = render(
      <AdaptiveStack breakpoint={600}>
        <Text>A</Text>
        <Text>B</Text>
      </AdaptiveStack>,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders FlowLayout', () => {
    const tree = render(
      <FlowLayout>
        <Text>Tag 1</Text>
        <Text>Tag 2</Text>
      </FlowLayout>,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders StickyHeader', () => {
    const tree = render(
      <StickyHeader header={<Text>Header</Text>}>
        <Text>Content</Text>
      </StickyHeader>,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders PageControl', () => {
    const tree = render(<PageControl pageCount={3} currentPage={1} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders Accordion', () => {
    const tree = render(
      <Accordion
        sections={[
          { key: 'a', title: 'Section A', content: <Text>Content A</Text> },
          { key: 'b', title: 'Section B', content: <Text>Content B</Text> },
        ]}
      />,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders Timeline', () => {
    const tree = render(
      <Timeline
        events={[
          {
            key: '1',
            title: 'Order placed',
            subtitle: 'Your order was placed',
            timestamp: '9:00 AM',
          },
          { key: '2', title: 'Shipped', timestamp: '2:00 PM' },
        ]}
      />,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders ColorSwatch', () => {
    const tree = render(<ColorSwatch color="#2F6FED" label="Blue" isSelected />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders PhoneInput', () => {
    const tree = render(<PhoneInput value="" onChangeText={() => {}} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders CurrencyInput', () => {
    const tree = render(<CurrencyInput value={19.99} onValueChange={() => {}} />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders NetworkStatusBanner', () => {
    const tree = render(<NetworkStatusBanner isOffline />);
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders ConfirmDialog', () => {
    const tree = render(
      <ConfirmDialog
        visible
        title="Delete item?"
        message="This cannot be undone."
        onConfirm={() => {}}
        onCancel={() => {}}
        isDestructive
      />,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders SafeAreaWrapper', () => {
    const tree = render(
      <SafeAreaWrapper>
        <Text>Content</Text>
      </SafeAreaWrapper>,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('renders LabeledDivider', () => {
    const tree = render(<LabeledDivider label="OR" alignment="center" />);
    expect(tree.toJSON()).toBeTruthy();
  });
});

// ─── Theme provider ───────────────────────────────────────────────────────────

/** Helper: a consumer that exposes the current theme colours via a Text node. */
const ThemeConsumer: React.FC = () => {
  const { theme } = useSyzygyTheme();
  return <Text testID="primary-color">{theme.colors.primary}</Text>;
};

/** Helper: a consumer that calls setTheme when rendered, for mutation tests. */
const ThemeSwitcher: React.FC<{ nextTheme: typeof defaultTheme }> = ({ nextTheme }) => {
  const { setTheme } = useSyzygyTheme();
  React.useEffect(() => {
    setTheme(nextTheme);
  }, [nextTheme, setTheme]);
  return <ThemeConsumer />;
};

describe('SyzygyThemeProvider', () => {
  it('renders its children', () => {
    const tree = render(
      <SyzygyThemeProvider>
        <Text>child</Text>
      </SyzygyThemeProvider>,
    );
    expect(tree.toJSON()).toBeTruthy();
  });

  it('provides the default theme when no theme prop is given', () => {
    const tree = render(
      <SyzygyThemeProvider>
        <ThemeConsumer />
      </SyzygyThemeProvider>,
    );
    const node = tree.root.findByProps({ testID: 'primary-color' });
    expect(node.props.children).toBe(defaultTheme.colors.primary);
  });

  it('provides the theme passed via the theme prop', () => {
    const tree = render(
      <SyzygyThemeProvider theme={darkTheme}>
        <ThemeConsumer />
      </SyzygyThemeProvider>,
    );
    const node = tree.root.findByProps({ testID: 'primary-color' });
    expect(node.props.children).toBe(darkTheme.colors.primary);
  });

  it('responds to runtime theme changes via setTheme', () => {
    const tree = render(
      <SyzygyThemeProvider theme={defaultTheme}>
        <ThemeSwitcher nextTheme={darkTheme} />
      </SyzygyThemeProvider>,
    );
    // After the effect runs the consumer should reflect the dark theme.
    const node = tree.root.findByProps({ testID: 'primary-color' });
    expect(node.props.children).toBe(darkTheme.colors.primary);
  });

  it('SyzygyThemeOverride provides a subtree-level theme', () => {
    const tree = render(
      <SyzygyThemeProvider theme={defaultTheme}>
        <SyzygyThemeOverride theme={darkTheme}>
          <ThemeConsumer />
        </SyzygyThemeOverride>
      </SyzygyThemeProvider>,
    );
    const node = tree.root.findByProps({ testID: 'primary-color' });
    expect(node.props.children).toBe(darkTheme.colors.primary);
  });
});
