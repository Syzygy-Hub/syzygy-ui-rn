import { startsWithPlus, toAsciiDigits } from './digits';

export interface CurrencyParseOptions {
  /** BCP 47 tag or `ll_CC`. Decides the decimal separator. Default `en-US`. */
  locale?: string;
  /** ISO 4217 code. Decides how many fraction digits are kept. Default `USD`. */
  currency?: string;
}

export interface CurrencyParseResult {
  /** What the field should show: digits and separators in the order they were typed. */
  text: string;
  /** The amount, or `null` when there are no digits. */
  value: number | null;
}

const ZERO_DECIMAL = 'BIF CLP DJF GNF ISK JPY KMF KRW PYG RWF UGX UYI VND VUV XAF XOF XPF';
const THREE_DECIMAL = 'BHD IQD JOD KWD LYD OMR TND';

/** Fraction digits of an ISO 4217 currency. */
export const currencyFractionDigits = (currency: string): number => {
  const code = currency.toUpperCase();
  if (ZERO_DECIMAL.split(' ').includes(code)) return 0;
  return THREE_DECIMAL.split(' ').includes(code) ? 3 : 2;
};

/** The locale's decimal separator, "." or ",". */
export const decimalSeparator = (locale: string): '.' | ',' =>
  // `formatToParts` is not available in every Hermes build, so read a formatted number.
  new Intl.NumberFormat(locale.replace('_', '-')).format(1.5).includes(',') ? ',' : '.';

/**
 * Parses a typed currency amount.
 *
 * The locale's decimal separator is the decimal point and the other of "." and "," groups
 * thousands, except that a single such separator followed by one or two digits at the end of
 * the text is also a decimal point.
 */
export const parseCurrencyInput = (
  input: string,
  { locale = 'en-US', currency = 'USD' }: CurrencyParseOptions = {},
): CurrencyParseResult => {
  const decimal = decimalSeparator(locale);
  const grouping = decimal === '.' ? ',' : '.';
  const fractionDigits = currencyFractionDigits(currency);

  const sign = input.trim().startsWith('-') ? '-' : '';
  let text = input.replace(/[^0-9.,]/g, '');

  const point = text.indexOf(decimal);
  if (point >= 0) {
    const whole = text.slice(0, point);
    // Later separators are ignored; the digits after them are kept.
    const fraction = text.slice(point + 1).replace(/[.,]/g, '');
    text = fractionDigits === 0 ? whole : whole + decimal + fraction.slice(0, fractionDigits);
  }

  const separators = text.match(/[.,]/g) ?? [];
  const otherIsDecimal =
    separators.length === 1 && separators[0] === grouping && /[.,]\d{1,2}$/.test(text);
  let normalized = otherIsDecimal
    ? text.replace(grouping, '.')
    : text.split(grouping).join('').replace(decimal, '.');

  const [whole, fraction] = normalized.split('.');
  if (fraction !== undefined) {
    normalized = `${whole}.${fraction.slice(0, fractionDigits)}`;
  }

  const value = /\d/.test(normalized) ? parseFloat(sign + normalized) : null;
  return { text: sign + text, value };
};

/** Keeps digits, written as ASCII, and one leading "+", up to 15 digits. */
export const sanitizePhoneNumber = (input: string): string => {
  const plus = startsWithPlus(input) ? '+' : '';
  return plus + toAsciiDigits(input).replace(/\D/g, '').slice(0, 15);
};

/** Keeps the first `length` digits. */
export const sanitizeOneTimeCode = (input: string, length = 6): string =>
  input.replace(/\D/g, '').slice(0, length);
