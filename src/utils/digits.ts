const DIGIT = /\p{Nd}/u;

/** Writes every Unicode decimal digit as ASCII. Superscripts are not decimal digits. */
export const toAsciiDigits = (text: string): string =>
  text.replace(/\p{Nd}/gu, (digit) => {
    const code = digit.codePointAt(0) ?? 0;
    // Decimal digits come in runs of ten starting at zero, so the place in the run is the value.
    let before = 0;
    while (DIGIT.test(String.fromCodePoint(code - before - 1))) before += 1;
    return String(before % 10);
  });

/** Whether the first character that is not white space or "(" is "+" or the full-width plus. */
export const startsWithPlus = (text: string): boolean => /^[\s(]*[+\uFF0B]/.test(text);
