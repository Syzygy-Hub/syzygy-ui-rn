import type { DateFormatting, SyzygyDateStyle, SyzygyTimestamp } from 'syzygy-foundation-rn';

import { addedStrings } from '../theme/addedStrings';
import type { SyzygyStrings } from '../theme/SyzygyStrings';

export interface SyzygyDateFormatterOptions {
  /** BCP 47 tag. Default: the device's. */
  locale?: string;
  /** IANA name, for example "Asia/Kolkata". Default: the device's. */
  timeZone?: string;
  /** Replacements for the English relative text, used where the platform has no formatter. */
  strings?: Partial<SyzygyStrings>;
}

const OPTIONS: Record<Exclude<SyzygyDateStyle, 'relative'>, Intl.DateTimeFormatOptions> = {
  short: { day: 'numeric', month: 'numeric', year: '2-digit' },
  medium: { day: 'numeric', month: 'short', year: 'numeric' },
  time: { hour: 'numeric', minute: '2-digit' },
};

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** Foundation `DateFormatting` over the platform's locale-aware formatters. */
export class SyzygyDateFormatter implements DateFormatting {
  locale?: string;
  timeZone?: string;
  private readonly strings?: Partial<SyzygyStrings>;

  constructor({ locale, timeZone, strings }: SyzygyDateFormatterOptions = {}) {
    this.locale = locale;
    this.timeZone = timeZone;
    this.strings = strings;
  }

  format(timestamp: SyzygyTimestamp, style: SyzygyDateStyle, now: SyzygyTimestamp): string {
    if (style === 'relative') {
      return this.relative(timestamp.millisecondsSinceEpoch - now.millisecondsSinceEpoch);
    }
    return new Intl.DateTimeFormat(this.locale, {
      ...OPTIONS[style],
      timeZone: this.timeZone,
    }).format(timestamp.toDate());
  }

  private relative(milliseconds: number): string {
    const distance = Math.abs(milliseconds);
    const [unit, size] =
      distance >= DAY
        ? (['day', DAY] as const)
        : distance >= HOUR
          ? (['hour', HOUR] as const)
          : (['minute', MINUTE] as const);
    const count = Math.floor(distance / size);
    const past = milliseconds < 0;

    // Hermes has no `Intl.RelativeTimeFormat`; the strings stand in for it.
    if (typeof Intl.RelativeTimeFormat === 'function') {
      const formatter = new Intl.RelativeTimeFormat(this.locale, { style: 'short' });
      if (count === 0) {
        return new Intl.RelativeTimeFormat(this.locale, { numeric: 'auto' }).format(0, 'second');
      }
      return formatter.format(past ? -count : count, unit);
    }

    const text = { ...addedStrings, ...this.strings };
    if (count === 0) return text.justNow;
    if (unit === 'day') return past ? text.daysAgo(count) : text.inDays(count);
    if (unit === 'hour') return past ? text.hoursAgo(count) : text.inHours(count);
    return past ? text.minutesAgo(count) : text.inMinutes(count);
  }
}
