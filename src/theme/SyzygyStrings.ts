/** Every built-in English string. Override any of them with `<SyzygyThemeProvider strings={...}>`. */
export interface SyzygyStrings {
  confirm: string;
  cancel: string;
  retry: string;
  close: string;
  back: string;
  action: string;
  loading: string;
  noInternet: string;
  selectDate: string;
  selectTime: string;
  search: string;
  searchOptionsPlaceholder: string;
  clearSearch: string;
  noMatches: string;
  phoneNumber: string;
  countryCode: (country: string, dialCode: string) => string;
  currencyAmount: string;
  oneTimeCode: string;
  tags: string;
  addTag: string;
  removeTag: (tag: string) => string;
  show: string;
  hide: string;
  showPassword: string;
  hidePassword: string;
  passwordWeak: string;
  passwordFair: string;
  passwordStrong: string;
  passwordVeryStrong: string;
  passwordStrength: (level: string) => string;
  increase: string;
  decrease: string;
  quantity: (value: number) => string;
  imageFailed: string;
  newItem: string;
  unreadCount: (count: number) => string;
  peopleCount: (count: number) => string;
  pageOf: (page: number, count: number) => string;
  ratingOutOf: (rating: number, max: number) => string;
  stars: (count: number) => string;
  stepOf: (step: number, count: number) => string;
  trendUp: string;
  trendDown: string;
  // Added in 3.5.7. Optional, so that a complete `SyzygyStrings` written for 3.5.0 still compiles.
  somethingWentWrong?: string;
  emptyTitle?: string;
  emptyBody?: string;
  justNow?: string;
  minutesAgo?: (minutes: number) => string;
  hoursAgo?: (hours: number) => string;
  daysAgo?: (days: number) => string;
  inMinutes?: (minutes: number) => string;
  inHours?: (hours: number) => string;
  inDays?: (days: number) => string;
}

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

export const defaultStrings: SyzygyStrings = {
  confirm: 'Confirm',
  cancel: 'Cancel',
  retry: 'Retry',
  close: 'Close',
  back: 'Back',
  action: 'Action',
  loading: 'Loading',
  noInternet: 'No internet connection',
  selectDate: 'Select date',
  selectTime: 'Select time',
  search: 'Search',
  searchOptionsPlaceholder: 'Search…',
  clearSearch: 'Clear search',
  noMatches: 'No matches',
  phoneNumber: 'Phone number',
  countryCode: (country, dialCode) => `Country code, ${country}, ${dialCode}`,
  currencyAmount: 'Currency amount',
  oneTimeCode: 'One-time code',
  tags: 'Tags',
  addTag: 'Add a tag',
  removeTag: (tag) => `Remove ${tag}`,
  show: 'Show',
  hide: 'Hide',
  showPassword: 'Show password',
  hidePassword: 'Hide password',
  passwordWeak: 'Weak',
  passwordFair: 'Fair',
  passwordStrong: 'Strong',
  passwordVeryStrong: 'Very Strong',
  passwordStrength: (level) => `Password strength: ${level}`,
  increase: 'Increase',
  decrease: 'Decrease',
  quantity: (value) => `Quantity: ${value}`,
  imageFailed: 'Image failed to load',
  newItem: 'New',
  unreadCount: (count) => `${count} unread`,
  peopleCount: (count) => `${count} people`,
  pageOf: (page, count) => `Page ${page} of ${count}`,
  ratingOutOf: (rating, max) => `Rating: ${rating} out of ${max} stars`,
  stars: (count) => `${count} star${count === 1 ? '' : 's'}`,
  stepOf: (step, count) => `Step ${step} of ${count}`,
  trendUp: 'Up',
  trendDown: 'Down',
  ...addedStrings,
};
