import type { SyzygyStrings } from './SyzygyStrings';

const days = (count: number) => `${count} day${count === 1 ? '' : 's'}`;

/** The English text of the strings added in 3.5.7. Not exported from the package. */
export const addedStrings = {
  somethingWentWrong: 'Something went wrong',
  emptyTitle: 'Nothing here yet',
  emptyBody: 'There is nothing to show.',
  justNow: 'just now',
  minutesAgo: (minutes: number) => `${minutes} min ago`,
  hoursAgo: (hours: number) => `${hours} h ago`,
  daysAgo: (count: number) => `${days(count)} ago`,
  inMinutes: (minutes: number) => `in ${minutes} min`,
  inHours: (hours: number) => `in ${hours} h`,
  inDays: (count: number) => `in ${days(count)}`,
} satisfies Partial<SyzygyStrings>;
