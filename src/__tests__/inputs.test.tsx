import React from 'react';
import { TextInput } from 'react-native';
import { act } from 'react-test-renderer';

import { CurrencyInput } from '../components/inputs/CurrencyInput';
import { OTPInput } from '../components/inputs/OTPInput';
import { PhoneInput } from '../components/inputs/PhoneInput';
import { SearchInput } from '../components/inputs/SearchInput';
import { SegmentedControl } from '../components/inputs/SegmentedControl';
import { SliderInput } from '../components/inputs/SliderInput';
import {
  currencyFractionDigits,
  parseCurrencyInput,
  sanitizePhoneNumber,
} from '../utils/inputParsers';

import { byTestID, render, styleOf, texts, update } from './helpers';

const field = (tree: ReturnType<typeof render>) => tree.root.findByType(TextInput);

describe('parseCurrencyInput', () => {
  it.each([
    ['en-US', 'USD', '1,250.00', 1250, '1,250.00'],
    ['en-US', 'USD', '$1,250.999', 1250.99, '1,250.99'],
    ['en-US', 'USD', '1.2.3', 1.23, '1.23'],
    ['en-US', 'USD', '1,250,000', 1250000, '1,250,000'],
    ['en-US', 'USD', '0.50', 0.5, '0.50'],
    ['en-US', 'USD', '-12.5', -12.5, '-12.5'],
    ['en-US', 'USD', '.', null, '.'],
    ['de-DE', 'EUR', '12,', 12, '12,'],
    ['de-DE', 'EUR', '12.50', 12.5, '12.50'],
    ['de-DE', 'EUR', '1.250', 1250, '1.250'],
    ['en-US', 'JPY', '12.5', 12, '12'],
    ['en-US', 'JPY', '1,500', 1500, '1,500'],
    ['en-US', 'KWD', '1.2345', 1.234, '1.234'],
  ])('%s %s "%s"', (locale, currency, typed, value, text) => {
    expect(parseCurrencyInput(typed, { locale, currency })).toEqual({ value, text });
  });

  it('knows the fraction digits', () => {
    expect([currencyFractionDigits('usd'), currencyFractionDigits('JPY')]).toEqual([2, 0]);
  });
});

describe('CurrencyInput', () => {
  it('reports null when emptied and does not bring the old value back', () => {
    const onValueChange = jest.fn();
    const tree = render(<CurrencyInput value={12} onValueChange={onValueChange} />);
    act(() => field(tree).props.onFocus());
    act(() => field(tree).props.onChangeText(''));
    expect(onValueChange).toHaveBeenLastCalledWith(null);
    update(tree, <CurrencyInput value={null} onValueChange={onValueChange} />);
    expect(field(tree).props.value).toBe('');
    act(() => field(tree).props.onBlur());
    expect(field(tree).props.value).toBe('');
  });

  it('keeps a trailing separator and zeros while the value comes back', () => {
    const tree = render(<CurrencyInput value={null} onValueChange={() => {}} />);
    act(() => field(tree).props.onFocus());
    act(() => field(tree).props.onChangeText('12.'));
    update(tree, <CurrencyInput value={12} onValueChange={() => {}} />);
    expect(field(tree).props.value).toBe('12.');
    act(() => field(tree).props.onChangeText('12.0'));
    update(tree, <CurrencyInput value={12} onValueChange={() => {}} />);
    expect(field(tree).props.value).toBe('12.0');
  });

  it('shows outside changes, formatted when not focused', () => {
    const tree = render(<CurrencyInput value={5} onValueChange={() => {}} />);
    expect(field(tree).props.value).toBe('$5.00');
    act(() => field(tree).props.onFocus());
    update(tree, <CurrencyInput value={7.5} onValueChange={() => {}} />);
    expect(field(tree).props.value).toBe('7.50');
  });

  it('edits with the locale decimal separator', () => {
    const tree = render(
      <CurrencyInput value={1.5} locale="de-DE" currency="EUR" onValueChange={() => {}} />,
    );
    act(() => field(tree).props.onFocus());
    expect(field(tree).props.value).toBe('1,50');
  });
});

describe('PhoneInput', () => {
  it('does not cut numbers at 10 digits', () => {
    expect(sanitizePhoneNumber('(020) 7946-0958 12')).toBe('02079460958' + '12');
  });

  it('keeps only a leading plus', () => {
    expect(sanitizePhoneNumber('+44+20')).toBe('+4420');
  });

  it('formats without losing digits', () => {
    const onChangeText = jest.fn();
    const tree = render(<PhoneInput value="" onChangeText={onChangeText} />);
    act(() => field(tree).props.onChangeText('98765 43210'));
    expect(onChangeText).toHaveBeenLastCalledWith('9876543210', '🇺🇸 +1 9876543210');
    act(() => field(tree).props.onChangeText('+919876543210'));
    expect(onChangeText).toHaveBeenLastCalledWith('+919876543210', '+919876543210');
  });

  it('reports empty when cleared', () => {
    const onChangeText = jest.fn();
    const tree = render(<PhoneInput value="123" onChangeText={onChangeText} />);
    act(() => field(tree).props.onChangeText(''));
    expect(onChangeText).toHaveBeenLastCalledWith('', '');
  });
});

describe('OTPInput', () => {
  const setup = (code: string) => {
    const onCodeChange = jest.fn();
    const tree = render(<OTPInput code={code} onCodeChange={onCodeChange} />);
    return {
      tree,
      onCodeChange,
      type: (t: string) => act(() => field(tree).props.onChangeText(t)),
    };
  };

  it('asks for system autofill', () => {
    const { tree } = setup('');
    expect(field(tree).props.textContentType).toBe('oneTimeCode');
    expect(field(tree).props.autoComplete).toBe('one-time-code');
    expect(field(tree).props.maxLength).toBeUndefined();
  });

  it('fills every box from one paste', () => {
    const { tree } = setup('123456');
    const boxes = [0, 1, 2, 3, 4, 5].map(
      (i) => byTestID(tree, `syzygy-otp-box-${i}`)[0].findByType('Text' as never).props.children,
    );
    expect(boxes.join('')).toBe('123456');
  });

  it('a whole code pasted after some digits replaces them', () => {
    const { onCodeChange, type } = setup('12');
    type('12987654');
    expect(onCodeChange).toHaveBeenLastCalledWith('987654');
  });

  it('does the same for a code longer than six digits', () => {
    const onCodeChange = jest.fn();
    const tree = render(<OTPInput length={8} code="12" onCodeChange={onCodeChange} />);
    act(() => field(tree).props.onChangeText('1287654321'));
    expect(onCodeChange).toHaveBeenLastCalledWith('87654321');
  });

  it('backspace removes the previous digit and clearing resets all', () => {
    const { onCodeChange, type } = setup('123');
    type('12');
    expect(onCodeChange).toHaveBeenLastCalledWith('12');
    type('');
    expect(onCodeChange).toHaveBeenLastCalledWith('');
  });
});

describe('SearchInput', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  const element = (value: string, search: jest.Mock) => (
    // A new callback on every render, as an inline function would be.
    <SearchInput
      value={value}
      onChangeText={() => {}}
      onSearchTextChanged={(text, signal) => search(text, signal)}
    />
  );
  const wait = () => act(() => jest.advanceTimersByTime(300));

  it('searches once per text, however often the parent renders', () => {
    const search = jest.fn();
    const tree = render(element('', search));
    wait();
    expect(search).not.toHaveBeenCalled();
    update(tree, element('a', search));
    update(tree, element('ab', search));
    wait();
    update(tree, element('ab', search));
    wait();
    expect(search.mock.calls.map((c) => c[0])).toEqual(['ab']);
  });

  it('aborts the previous search so the latest wins', () => {
    const search = jest.fn();
    const tree = render(element('a', search));
    wait();
    update(tree, element('ab', search));
    wait();
    expect(search.mock.calls[0][1].aborted).toBe(true);
    expect(search.mock.calls[1][1].aborted).toBe(false);
  });
});

/** A responder event as React Native's gesture system would deliver it. */
const touch = (locationX: number, pageX: number, time: number) => ({
  nativeEvent: { locationX, pageX, touches: [{}] },
  touchHistory: {
    numberActiveTouches: 1,
    indexOfSingleActiveTouch: 0,
    mostRecentTimeStamp: time,
    touchBank: [
      {
        touchActive: true,
        startPageX: 0,
        startPageY: 0,
        startTimeStamp: 0,
        currentPageX: pageX,
        currentPageY: 0,
        currentTimeStamp: time,
        previousPageX: pageX - (time > 1 ? 100 : 0),
        previousPageY: 0,
        previousTimeStamp: time - 1,
      },
    ],
  },
});

describe('SliderInput', () => {
  const setup = () => {
    const onValueChange = jest.fn();
    const tree = render(
      <SliderInput label="Volume" value={0.5} onValueChange={onValueChange} step={0.1} />,
    );
    const slider = () => byTestID(tree, 'syzygy-slider')[0];
    // The width arrives after the pan responder was created.
    act(() => slider().props.onLayout({ nativeEvent: { layout: { width: 200 } } }));
    return { tree, slider, onValueChange };
  };

  it('moves on tap and drag', () => {
    const { slider, onValueChange } = setup();
    act(() => {
      slider().props.onResponderGrant(touch(50, 50, 1));
    });
    expect(onValueChange).toHaveBeenLastCalledWith(0.25);
    act(() => {
      slider().props.onResponderMove(touch(0, 150, 2));
    });
    expect(onValueChange).toHaveBeenLastCalledWith(0.75);
  });

  it('keeps the drag inside a scroll view', () => {
    const { slider } = setup();
    expect(slider().props.onResponderTerminationRequest(touch(0, 0, 1))).toBe(false);
  });

  it('has a value and screen-reader actions', () => {
    const { slider, onValueChange, tree } = setup();
    expect(slider().props.accessibilityRole).toBe('adjustable');
    expect(slider().props.accessibilityValue).toEqual({ min: 0, max: 100, now: 50, text: '0.50' });
    act(() => slider().props.onAccessibilityAction({ nativeEvent: { actionName: 'decrement' } }));
    expect(onValueChange).toHaveBeenLastCalledWith(0.4);
    expect(styleOf(byTestID(tree, 'syzygy-slider-fill')[0]).width).toBe('50%');
    expect(texts(tree)).toContain('0.50');
  });
});

describe('SegmentedControl', () => {
  const segments = (tree: ReturnType<typeof render>) =>
    tree.root.findAll(
      (node) => typeof node.type === 'string' && node.props.accessibilityState !== undefined,
    );
  const press = (tree: ReturnType<typeof render>, label: string) => {
    const segment = tree.root.findAll(
      (node) => node.props.accessibilityLabel === label && typeof node.props.onPress === 'function',
    )[0];
    act(() => segment.props.onPress());
  };

  it('selects one option by default', () => {
    const onSelectionChange = jest.fn();
    const tree = render(
      <SegmentedControl
        options={['Day', 'Week']}
        selection="Day"
        optionTitle={(o) => o}
        onSelectionChange={onSelectionChange}
      />,
    );
    press(tree, 'Week');
    expect(onSelectionChange).toHaveBeenCalledWith('Week');
    expect(segments(tree).map((n) => n.props.accessibilityState.selected)).toEqual([true, false]);
  });

  it('toggles each option on its own with multiSelect', () => {
    const onSelectionChange = jest.fn();
    const tree = render(
      <SegmentedControl
        multiSelect
        options={['Day', 'Week', 'Month']}
        selection={['Day']}
        optionTitle={(o) => o}
        onSelectionChange={onSelectionChange}
      />,
    );
    press(tree, 'Week');
    expect(onSelectionChange).toHaveBeenLastCalledWith(['Day', 'Week']);
    press(tree, 'Day');
    expect(onSelectionChange).toHaveBeenLastCalledWith([]);
    expect(segments(tree).map((n) => n.props.accessibilityState.checked)).toEqual([
      true,
      false,
      false,
    ]);
  });
});
