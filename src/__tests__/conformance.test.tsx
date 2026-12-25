import React, { useState } from 'react';
import { TextInput } from 'react-native';
import { act } from 'react-test-renderer';

import { CurrencyInput } from '../components/inputs/CurrencyInput';
import { OTPInput } from '../components/inputs/OTPInput';
import { PhoneInput } from '../components/inputs/PhoneInput';
import { darkThemeColors, defaultColors } from '../theme';
import {
  parseCurrencyInput,
  sanitizeOneTimeCode,
  sanitizePhoneNumber,
} from '../utils/inputParsers';

import cases from './fixtures/conformance-ui.json';
import { render } from './helpers';

/** Copy of the Hub's engineering/conformance/ui.json; every case id is named by a test. */
type Case = {
  area: string;
  id: string;
  given: { locale?: string; typed?: string; pasted?: string; length?: number; theme?: string };
  expect: { value?: number | string | null; text?: string; hex?: string };
};

const inArea = (area: string) =>
  (cases as unknown as Case[]).filter((c) => c.area === area).map((c) => [c.id, c] as const);

it('covers every case area', () => {
  const areas = new Set((cases as unknown as Case[]).map((c) => c.area));
  expect([...areas].sort()).toEqual(['currency', 'otp', 'phone', 'theme']);
});

describe('ui conformance: currency', () => {
  it.each(inArea('currency'))('%s', (_id, { given, expect: expected }) => {
    const result = parseCurrencyInput(given.typed!, { locale: given.locale });
    expect(result.value).toBe(expected.value);
    if (expected.text !== undefined) expect(result.text).toBe(expected.text);
  });

  it.each(inArea('currency'))('%s (typed one key at a time)', (_id, { given, ...rest }) => {
    const reported: (number | null)[] = [];
    const Field = () => {
      const [value, setValue] = useState<number | null>(null);
      return (
        <CurrencyInput
          locale={given.locale}
          value={value}
          onValueChange={(next) => {
            reported.push(next);
            setValue(next);
          }}
        />
      );
    };
    const tree = render(<Field />);
    const input = () => tree.root.findByType(TextInput);
    act(() => input().props.onFocus());
    for (const key of given.typed!) {
      act(() => input().props.onChangeText(input().props.value + key));
    }
    expect(reported.at(-1) ?? null).toBe(rest.expect.value);
    if (rest.expect.text !== undefined) expect(input().props.value).toBe(rest.expect.text);
  });
});

describe('ui conformance: phone', () => {
  it.each(inArea('phone'))('%s', (_id, { given, expect: expected }) => {
    expect(sanitizePhoneNumber(given.typed!)).toBe(expected.value);
    const onChangeText = jest.fn();
    const tree = render(<PhoneInput value="" onChangeText={onChangeText} />);
    act(() => tree.root.findByType(TextInput).props.onChangeText(given.typed));
    expect(onChangeText.mock.calls[0][0]).toBe(expected.value);
  });
});

describe('ui conformance: otp', () => {
  it.each(inArea('otp'))('%s', (_id, { given, expect: expected }) => {
    expect(sanitizeOneTimeCode(given.pasted!, given.length)).toBe(expected.value);
    const onCodeChange = jest.fn();
    const tree = render(<OTPInput length={given.length} code="" onCodeChange={onCodeChange} />);
    act(() => tree.root.findByType(TextInput).props.onChangeText(given.pasted));
    expect(onCodeChange).toHaveBeenCalledWith(expected.value);
  });
});

describe('ui conformance: theme', () => {
  it.each(inArea('theme'))('%s', (_id, { given, expect: expected }) => {
    const colors = given.theme === 'dark' ? darkThemeColors : defaultColors;
    expect(colors.primary).toBe(expected.hex);
  });
});
