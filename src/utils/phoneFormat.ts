import { startsWithPlus, toAsciiDigits } from './digits';

const LONGEST: Record<string, number> = { '+1': 10, '+44': 10, '+91': 10 };

/** E.164. */
const LONGEST_OTHER = 15;

/** Cuts the digits into groups of the given sizes; what is left over is the last group. */
const split = (digits: string, sizes: number[]): string => {
  const groups: string[] = [];
  let start = 0;
  for (const size of sizes) {
    if (start >= digits.length) break;
    groups.push(digits.slice(start, start + size));
    start += size;
  }
  if (start < digits.length) groups.push(digits.slice(start));
  return groups.join(' ');
};

const northAmerican = (digits: string): string => {
  if (!digits) return '';
  if (digits.length <= 3) return `(${digits}`;
  const start = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}`;
  return digits.length <= 6 ? start : `${start} - ${digits.slice(6)}`;
};

/**
 * Groups a phone number for reading, by the dial code of its country. Any Unicode decimal digit
 * counts and is shown as ASCII. A number whose first character that is not white space or "(" is
 * "+" (or the full-width plus), or that is too long for the country, is returned unchanged. Text
 * with no digits gives "". No digit is ever dropped.
 */
export const formatPhoneNumber = (number: string, dialCode: string): string => {
  if (startsWithPlus(number)) return number;
  const digits = toAsciiDigits(number).replace(/\D/g, '');
  if (digits.length > (LONGEST[dialCode] ?? LONGEST_OTHER)) return number;
  switch (dialCode) {
    case '+1':
      return northAmerican(digits);
    case '+44':
      return split(digits, digits.startsWith('20') ? [2, 4] : [4]);
    case '+91':
      return split(digits, [5]);
    default: {
      const threes = Math.max(0, Math.ceil((digits.length - 4) / 3));
      return split(digits, Array<number>(threes).fill(3));
    }
  }
};
