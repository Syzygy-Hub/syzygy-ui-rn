import type { ValidationRule } from 'syzygy-foundation-rn';

/** Runs every rule on the value and returns all their messages, in the order of the rules. */
export const validationMessages = <T>(
  value: T,
  rules: ReadonlyArray<ValidationRule<T>>,
): string[] => rules.flatMap((rule) => rule.validate(value).messages);
