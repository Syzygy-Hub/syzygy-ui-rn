import React from 'react';
import {
  FlatList,
  Image,
  RefreshControl,
  Text,
  TextInput as RNTextInput,
  TouchableOpacity,
} from 'react-native';
import { act } from 'react-test-renderer';
import {
  appendPage,
  createPage,
  createSyzygyTimestamp,
  LoadState,
  LogLevel,
  SyzygyError,
  SyzygyErrorCode,
  SyzygyErrorSeverity,
  ValidationResult,
  ValidationRule,
} from 'syzygy-foundation-rn';
import {
  MockConnectivityProvider,
  MockLogger,
  SpyAnalyticsProvider,
} from 'syzygy-foundation-rn/testing';

import {
  BackButton,
  ConnectivityBanner,
  DatePickerField,
  DestructiveButton,
  FloatingActionButton,
  FormattedDateText,
  FormField,
  formatPhoneNumber,
  sanitizePhoneNumber,
  GhostButton,
  IconButton,
  LazyImageView,
  LoadStateView,
  PagedList,
  PhoneInput,
  PrimaryButton,
  SecondaryButton,
  SecureInput,
  SyzygyDateFormatter,
  SyzygyErrorStateView,
  SyzygyThemeProvider,
  validationMessages,
} from '../index';
import * as Library from '../index';
import { imageHost, isLoadableImageUri } from '../utils/imageAddress';

import { render, texts, update } from './helpers';

const failure = (code: SyzygyErrorCode, message = 'It broke'): SyzygyError =>
  Object.assign(new Error(message), { code, severity: SyzygyErrorSeverity.Error });

const rule = (check: (value: string) => boolean, message: string): ValidationRule<string> => ({
  validate: (value) =>
    check(value) ? ValidationResult.valid() : ValidationResult.invalid([message]),
});

const rules = [rule((v) => v.length > 0, 'Required'), rule((v) => v.includes('@'), 'Needs an @')];

const press = (tree: ReturnType<typeof render>) =>
  act(() => tree.root.findByType(TouchableOpacity).props.onPress());

describe('forms', () => {
  it('returns every message', () => {
    expect(validationMessages('', rules)).toEqual(['Required', 'Needs an @']);
    expect(validationMessages('a@b', rules)).toEqual([]);
  });

  const field = (value: string, extra: { showErrors?: boolean; error?: string } = {}) => (
    <FormField label="Email" value={value} rules={rules} {...extra}>
      <Text>child</Text>
    </FormField>
  );

  it('shows the first message only once the value has changed', () => {
    const tree = render(field(''));
    expect(texts(tree)).not.toContain('Required');
    update(tree, field('a'));
    expect(texts(tree)).toContain('Needs an @');
    update(tree, field(''));
    expect(texts(tree)).toContain('Required');
    expect(texts(tree)).not.toContain('Needs an @');
  });

  it('shows at once on submit, and an explicit error wins', () => {
    const tree = render(field('', { showErrors: true }));
    expect(texts(tree)).toContain('Required');
    update(tree, field('', { showErrors: true, error: 'Taken' }));
    expect(texts(tree)).toContain('Taken');
    expect(texts(tree)).not.toContain('Required');
  });
});

describe('phone numbers', () => {
  it.each([
    ['+1', '5551234567', '(555) 123 - 4567'],
    ['+44', '7911123456', '7911 123456'],
    ['+44', '2079460958', '20 7946 0958'],
    ['+91', '9876543210', '98765 43210'],
    ['+91', '987654', '98765 4'],
    ['+91', '12345678901', '12345678901'],
    ['+49', '123', '123'],
    ['+49', '1234567', '123 4567'],
    ['+49', '12345678', '123 456 78'],
    ['+1', '1234567890123456', '1234567890123456'],
  ])('%s %s', (dialCode, number, expected) => {
    expect(formatPhoneNumber(number, dialCode)).toBe(expected);
  });

  it('keeps "+" numbers and over-long ones, and drops no digit', () => {
    expect(formatPhoneNumber('+919876543210', '+91')).toBe('+919876543210');
    expect(formatPhoneNumber('55512345678', '+1')).toBe('55512345678');
    expect(formatPhoneNumber('1234567890123456', '+49')).toBe('1234567890123456');
    expect(formatPhoneNumber('123456789012345', '+49').replace(/ /g, '')).toBe('123456789012345');
    expect(formatPhoneNumber('', '+1')).toBe('');
  });

  it('reads any Unicode decimal digit as ASCII, but not superscripts', () => {
    expect(formatPhoneNumber('٩٨٧٦٥४३२१०', '+91')).toBe('98765 43210');
    expect(formatPhoneNumber('５５５１２３𝟒𝟓𝟔𝟕', '+1')).toBe('(555) 123 - 4567');
    expect(formatPhoneNumber('123²³', '+49')).toBe('123');
    expect(sanitizePhoneNumber('＋٤٤ ²0')).toBe('+440');
  });

  it('keeps a number with "+" behind white space or "(", and gives "" without digits', () => {
    for (const number of ['(+44) 7911 123456', ' ( ＋91 98765']) {
      expect(formatPhoneNumber(number, '+44')).toBe(number);
    }
    expect(formatPhoneNumber('(abc) ²', '+1')).toBe('');
    expect(formatPhoneNumber('+', '+44')).toBe('+');
    expect(sanitizePhoneNumber('+')).toBe('+');
  });

  it('groups with the chosen country while the input is not focused', () => {
    const tree = render(
      <PhoneInput value="9876543210" selectedCountryCode="IN" onChangeText={() => {}} />,
    );
    const input = () => tree.root.findByType(RNTextInput);
    expect(input().props.value).toBe('98765 43210');
    act(() => input().props.onFocus());
    expect(input().props.value).toBe('9876543210');
    act(() => input().props.onBlur());
    expect(input().props.value).toBe('98765 43210');
  });
});

it('does not export internal helpers', () => {
  expect(Object.keys(Library)).not.toEqual(expect.arrayContaining(['addedStrings']));
  expect(Object.keys(Library)).not.toEqual(expect.arrayContaining(['ErrorStateLayout']));
  expect(Object.keys(Library)).toContain('ErrorStateView');
});

it('a secure input never suggests or corrects, also while its text is shown', () => {
  const asked = { autoCorrect: true, spellCheck: true, autoCapitalize: 'words' } as const;
  const tree = render(
    <SecureInput label="Password" value="x" onChangeText={() => {}} {...asked} />,
  );
  const input = () => tree.root.findByType(RNTextInput).props;
  const off = { autoCorrect: false, spellCheck: false, autoCapitalize: 'none' };
  expect(input()).toMatchObject({ ...off, secureTextEntry: true });
  press(tree);
  expect(input()).toMatchObject({ ...off, secureTextEntry: false });
});

describe('error view', () => {
  it.each([
    [SyzygyErrorCode.timeout, true],
    [SyzygyErrorCode.forbidden, false],
  ])('%s offers retry: %s', (code, retryable) => {
    const tree = render(<SyzygyErrorStateView error={failure(code)} onRetryPress={() => {}} />);
    expect(texts(tree)).toContain('Something went wrong');
    expect(texts(tree)).toContain('It broke');
    expect(tree.root.findAllByType(TouchableOpacity)).toHaveLength(retryable ? 1 : 0);
  });

  it('has no button without a retry action, and takes replaced strings', () => {
    const tree = render(
      <SyzygyThemeProvider strings={{ somethingWentWrong: 'Oh no' }}>
        <SyzygyErrorStateView error={failure(SyzygyErrorCode.timeout)} />
      </SyzygyThemeProvider>,
    );
    expect(texts(tree)).toContain('Oh no');
    expect(tree.root.findAllByType(TouchableOpacity)).toHaveLength(0);
  });
});

it('the banner follows the provider and does not dispose it', () => {
  const provider = new MockConnectivityProvider('unknown');
  const dispose = jest.spyOn(provider, 'dispose');
  const tree = render(<ConnectivityBanner provider={provider} />);
  expect(tree.toJSON()).toBeNull();
  act(() => provider.setState('disconnected'));
  expect(texts(tree)).toContain('No internet connection');
  act(() => provider.setState('connected'));
  expect(tree.toJSON()).toBeNull();
  act(() => tree.unmount());
  expect(dispose).not.toHaveBeenCalled();
});

describe('LoadStateView', () => {
  const view = (state: LoadState<string>) => (
    <LoadStateView state={state} retry={() => {}} content={(v) => <Text>{`value ${v}`}</Text>} />
  );
  const error = failure(SyzygyErrorCode.serverError);

  it.each([
    ['loading', LoadState.loading<string>(), 'Loading'],
    ['loaded', LoadState.loaded('a'), 'value a'],
    ['empty', LoadState.empty<string>(), 'Nothing here yet'],
    ['failed', LoadState.failed<string>(error), 'Something went wrong'],
    ['refreshing', LoadState.loading('old'), 'value old'],
  ])('%s', (_name, state, expected) => {
    expect(texts(render(view(state)))).toContain(expected);
  });

  it('keeps the value and adds a notice when a refresh fails', () => {
    const tree = render(view(LoadState.loaded('old').fail(error)));
    expect(texts(tree)).toContain('value old');
    expect(texts(tree)).toContain('It broke');
    expect(texts(tree)).not.toContain('Something went wrong');
    expect(tree.root.findAllByType(TouchableOpacity)).toHaveLength(1);
  });

  it('offers no retry in the notice for an error that is not retryable', () => {
    const forbidden = failure(SyzygyErrorCode.forbidden);
    const tree = render(view(LoadState.loaded('old').fail(forbidden)));
    expect(tree.root.findAllByType(TouchableOpacity)).toHaveLength(0);
  });

  it('gives the empty view its title and body', () => {
    expect(texts(render(view(LoadState.empty())))).toContain('There is nothing to show.');
  });
});

describe('dates', () => {
  const at = createSyzygyTimestamp(Date.UTC(2030, 0, 15, 12, 0));
  const back = (ms: number) => createSyzygyTimestamp(at.millisecondsSinceEpoch - ms);
  const formatter = new SyzygyDateFormatter({ locale: 'en-US', timeZone: 'UTC' });

  it('uses the locale and time zone, which can be set', () => {
    expect(formatter.format(at, 'short', at)).toBe('1/15/30');
    expect(formatter.format(at, 'medium', at)).toBe('Jan 15, 2030');
    expect(formatter.format(at, 'time', at)).toMatch(/^12:00\sPM$/);
    const other = new SyzygyDateFormatter({ locale: 'en-GB', timeZone: 'UTC' });
    other.timeZone = 'Asia/Kolkata';
    expect(other.format(at, 'time', at)).toMatch(/17:30/);
    expect(other.format(at, 'medium', at)).toBe('15 Jan 2030');
  });

  it('uses the platform for relative text where it has it', () => {
    expect(formatter.format(back(120_000), 'relative', at)).toMatch(/2 min.* ago/);
    expect(formatter.format(at, 'relative', back(7_200_000))).toMatch(/in 2 hr/);
  });

  it('uses the UI strings where the platform has none', () => {
    const real = Intl.RelativeTimeFormat;
    Object.assign(Intl, { RelativeTimeFormat: undefined });
    try {
      const say = (ms: number) => formatter.format(back(ms), 'relative', at);
      expect([30_000, 120_000, 7_200_000, 86_400_000, 172_800_000].map(say)).toEqual([
        'just now',
        '2 min ago',
        '2 h ago',
        '1 day ago',
        '2 days ago',
      ]);
      expect([-120_000, -7_200_000, -172_800_000].map(say)).toEqual([
        'in 2 min',
        'in 2 h',
        'in 2 days',
      ]);
    } finally {
      Object.assign(Intl, { RelativeTimeFormat: real });
    }
  });

  it('shows dates in the text and the picker field', () => {
    expect(texts(render(<FormattedDateText timestamp={at} formatter={formatter} />))).toContain(
      'Jan 15, 2030',
    );
    const tree = render(
      <DatePickerField label="When" date={at.toDate()} formatter={formatter} dateStyle="short" />,
    );
    expect(texts(tree)).toContain('1/15/30');
    const own = render(
      <DatePickerField
        label="When"
        date={at.toDate()}
        formatter={formatter}
        formatDate={() => 'mine'}
      />,
    );
    expect(texts(own)).toContain('mine');
  });
});

describe('PagedList', () => {
  const page = (pageNumber: number, total = 6) =>
    createPage({
      items: [1, 2, 3].map((i) => (pageNumber - 1) * 3 + i),
      totalCount: total,
      pageNumber,
      pageSize: 3,
    });
  const loadNext = jest.fn();
  const retry = jest.fn();
  const list = (
    state: LoadState<ReturnType<typeof page>>,
    refresh: { refreshing?: boolean; onRefresh?: () => void } = {},
  ) => (
    <PagedList
      {...refresh}
      state={state}
      loadNext={loadNext}
      retry={retry}
      row={(n) => <Text>{`row ${n}`}</Text>}
    />
  );
  const see = (tree: ReturnType<typeof render>, index: number) =>
    act(() =>
      tree.root.findByType(FlatList).props.onViewableItemsChanged({
        viewableItems: [{ index }],
        changed: [],
      }),
    );

  beforeEach(() => jest.clearAllMocks());

  it('asks once when the last row appears, and again for the next page', () => {
    const first = LoadState.loaded(page(1, 9));
    const tree = render(list(first));
    see(tree, 1);
    expect(loadNext).not.toHaveBeenCalled();
    see(tree, 2);
    see(tree, 2);
    update(tree, list(first));
    expect(loadNext).toHaveBeenCalledTimes(1);
    const second = appendPage(first, page(2, 9));
    update(tree, list(second));
    expect(loadNext).toHaveBeenCalledTimes(1);
    see(tree, 5);
    expect(loadNext).toHaveBeenCalledTimes(2);
  });

  it('after a reload, waits for the new list to show its last row, then asks again', () => {
    const first = LoadState.loaded(page(1, 9));
    const tree = render(list(first));
    see(tree, 2);
    expect(loadNext).toHaveBeenCalledTimes(1);
    update(tree, list(LoadState.loading()));
    update(tree, list(LoadState.loaded(page(1, 9))));
    expect(loadNext).toHaveBeenCalledTimes(1);
    see(tree, 2);
    expect(loadNext).toHaveBeenCalledTimes(2);
  });

  it('does not count a row seen beyond the end of a shorter reloaded list', () => {
    const long = appendPage(LoadState.loaded(page(1, 9)), page(2, 9));
    const tree = render(list(long));
    see(tree, 5);
    expect(loadNext).toHaveBeenCalledTimes(1);
    update(tree, list(long.startLoading()));
    update(tree, list(LoadState.loaded(page(1, 9))));
    expect(loadNext).toHaveBeenCalledTimes(1);
  });

  it('does not ask while loading, after a failure or on the last page', () => {
    const first = LoadState.loaded(page(1));
    const tree = render(list(first.startLoading()));
    see(tree, 2);
    update(tree, list(first.fail(failure(SyzygyErrorCode.timeout))));
    expect(loadNext).not.toHaveBeenCalled();
    expect(tree.root.findAllByType(Text).map((n) => n.props.children)).toContain('It broke');
    act(() => tree.root.findByType(TouchableOpacity).props.onPress());
    expect(retry).toHaveBeenCalledTimes(1);
    update(tree, list(LoadState.loaded(page(2))));
    see(tree, 2);
    expect(loadNext).not.toHaveBeenCalled();
  });

  it('pulls to refresh only when asked to, and keeps paging', () => {
    const first = LoadState.loaded(page(1, 9));
    const tree = render(list(first));
    expect(tree.root.findAllByType(RefreshControl)).toHaveLength(0);
    expect(tree.root.findByType(FlatList).props.refreshControl).toBeUndefined();

    const onRefresh = jest.fn();
    update(tree, list(first, { onRefresh }));
    const control = () => tree.root.findByType(FlatList).props.refreshControl.props;
    expect(control().refreshing).toBe(false);
    act(() => control().onRefresh());
    expect(onRefresh).toHaveBeenCalledTimes(1);
    update(tree, list(first, { onRefresh, refreshing: true }));
    expect(control().refreshing).toBe(true);
    see(tree, 2);
    expect(loadNext).toHaveBeenCalledTimes(1);
  });

  it('shows the first load, empty and failed states', () => {
    expect(texts(render(list(LoadState.loading())))).toContain('Loading');
    expect(texts(render(list(LoadState.empty())))).toContain('Nothing here yet');
    expect(texts(render(list(LoadState.failed(failure(SyzygyErrorCode.timeout)))))).toContain(
      'Something went wrong',
    );
  });
});

describe('tracking', () => {
  const buttons: [string, (props: object) => React.ReactElement][] = [
    ['primary', (p) => <PrimaryButton title="Secret title" onPress={() => {}} {...p} />],
    ['secondary', (p) => <SecondaryButton title="Secret title" onPress={() => {}} {...p} />],
    ['ghost', (p) => <GhostButton title="Secret title" onPress={() => {}} {...p} />],
    ['destructive', (p) => <DestructiveButton title="Secret title" onPress={() => {}} {...p} />],
    ['icon', (p) => <IconButton icon={null} accessibilityLabel="x" onPress={() => {}} {...p} />],
    ['floating', (p) => <FloatingActionButton icon={null} onPress={() => {}} {...p} />],
    ['back', (p) => <BackButton onPress={() => {}} {...p} />],
  ];

  it.each(buttons)('%s records only with a tracking name', (_name, button) => {
    const logger = new MockLogger();
    const analytics = new SpyAnalyticsProvider();
    press(render(button({ logger, analytics })));
    press(render(button({ logger, analytics, trackingName: '' })));
    press(render(button({ logger, analytics, trackingName: '  ' })));
    expect(logger.entries).toHaveLength(0);
    expect(analytics.trackedEvents).toHaveLength(0);

    const onPress = jest.fn();
    press(render(button({ logger, analytics, onPress, trackingName: 'save' })));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(logger.entries).toMatchObject([
      { level: LogLevel.Info, message: 'Button tapped', metadata: { button: 'save' } },
    ]);
    expect(analytics.trackedEvents).toMatchObject([
      { name: 'button_tap', properties: { button: 'save' } },
    ]);
  });
});

describe('image loading', () => {
  const setup = (uri: string) => {
    const logger = new MockLogger();
    const analytics = new SpyAnalyticsProvider();
    const tree = render(<LazyImageView uri={uri} logger={logger} analytics={analytics} />);
    return { tree, logger, analytics };
  };
  const secret = 'https://user:pw@cdn.test:8443/a.png?token=abc';

  afterEach(() => jest.useRealTimers());

  it.each(['file:///etc/a.png', 'data:image/png;base64,AAAA', 'ftp://h.test/a', '/a.png'])(
    'does not load %s',
    (uri) => {
      const { tree, analytics } = setup(uri);
      expect(tree.root.findAllByType(Image)).toHaveLength(0);
      expect(analytics.trackedEvents).toMatchObject([
        { name: 'image_load_failed', properties: { reason: 'unsupported_address' } },
      ]);
    },
  );

  it.each(['', '   '])('shows the fallback for "%s" without reporting it', (uri) => {
    const { tree, logger, analytics } = setup(uri);
    expect(tree.root.findAllByType(Image)).toHaveLength(0);
    expect(logger.entries).toHaveLength(0);
    expect(analytics.trackedEvents).toHaveLength(0);
  });

  it.each(['http://h.test/a.png', 'HTTPS://h.test/a.png'])('loads %s', (uri) => {
    expect(setup(uri).tree.root.findAllByType(Image)).toHaveLength(1);
  });

  it('reports a failure with the host and reason only', () => {
    const { tree, logger, analytics } = setup(secret);
    act(() => tree.root.findByType(Image).props.onError());
    const details = { host: 'cdn.test', reason: 'network' };
    expect(logger.entries).toMatchObject([{ level: LogLevel.Warning, metadata: details }]);
    expect(logger.entries[0].metadata).toEqual(details);
    expect(analytics.trackedEvents[0].properties).toEqual(details);
  });

  it('gives up after 15 seconds', () => {
    jest.useFakeTimers();
    const { tree, analytics } = setup(secret);
    act(() => {
      jest.advanceTimersByTime(14_999);
    });
    expect(tree.root.findAllByType(Image)).toHaveLength(1);
    act(() => {
      jest.advanceTimersByTime(1);
    });
    expect(tree.root.findAllByType(Image)).toHaveLength(0);
    expect(analytics.trackedEvents).toMatchObject([{ properties: { reason: 'timeout' } }]);
  });

  it('a loaded image does not time out', () => {
    jest.useFakeTimers();
    const { tree, analytics } = setup(secret);
    act(() => tree.root.findByType(Image).props.onLoad());
    act(() => {
      jest.advanceTimersByTime(20_000);
    });
    expect(tree.root.findAllByType(Image)).toHaveLength(1);
    expect(analytics.trackedEvents).toHaveLength(0);
  });

  it('finds the host', () => {
    expect(imageHost('https://a@b@h.test/p')).toBe('h.test');
    expect(imageHost('http://[::1]:80/p')).toBe('::1');
    for (const uri of ['http://@/a', 'https://:80/a', 'http://[]/a', ' https://h.test/a']) {
      expect(isLoadableImageUri(uri)).toBe(false);
    }
    expect(isLoadableImageUri('http://[::1]/a')).toBe(true);
    expect(imageHost('file:///tmp/a')).toBe('');
    expect(imageHost('data:image/png;base64,AAAA')).toBe('');
  });
});
