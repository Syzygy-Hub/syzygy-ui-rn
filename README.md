# syzygy-ui-rn

[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![npm](https://img.shields.io/npm/v/syzygy-ui-rn?label=npm&color=2F6FED)](https://www.npmjs.com/package/syzygy-ui-rn)
[![Version](https://img.shields.io/badge/version-3.5.7-2F6FED)](CHANGELOG.md)
[![Platform](https://img.shields.io/badge/Platform-iOS%20%7C%20Android%20%7C%20Web-lightgrey)](https://reactnative.dev)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![CI](https://github.com/Syzygy-Hub/syzygy-ui-rn/actions/workflows/ci.yml/badge.svg)](https://github.com/Syzygy-Hub/syzygy-ui-rn/actions/workflows/ci.yml)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Syzygy-Hub/.github/main/brand/assets/banners/syzygy-banner-dark-2400.png">
  <img src="https://raw.githubusercontent.com/Syzygy-Hub/.github/main/brand/assets/banners/syzygy-banner-light-2400.png" alt="Syzygy" width="500">
</picture>

The cross-platform design system layer of the Syzygy ecosystem — providing SyzygyTheme, runtime theme switching, and UI components across iOS, Android, React Native and Flutter.

Production-ready React Native component library with design tokens, Dark Mode, and no third-party dependencies.

## Role in the Syzygy Ecosystem

`syzygy-ui-rn` is the design system layer. Its only runtime dependency is `syzygy-foundation-rn` (contracts and primitives). It is usable without adopting Core, Services or AI.

Full ecosystem architecture: [ecosystem-fragment.md](https://github.com/Syzygy-Hub/.github/blob/main/docs/ecosystem-fragment.md)

## Requirements
- React Native 0.70+
- React 18+
- TypeScript 5+

## Installation
```sh
npm install syzygy-ui-rn@3.5.7 syzygy-foundation-rn
```

## Theming

syzygy-ui-rn ships a first-class theming system built on React Context.

### Setup

Wrap your app with `SyzygyThemeProvider`. It follows the system light/dark setting and updates live:

```tsx
import { SyzygyThemeProvider } from 'syzygy-ui-rn';

export default function App() {
  return <SyzygyThemeProvider>{/* your screens */}</SyzygyThemeProvider>;
}
```

### Your brand colours

Give your own light and dark themes. The app still switches with the system:

```tsx
import { copyWith, darkTheme, defaultTheme, SyzygyThemeProvider } from 'syzygy-ui-rn';

const brandLight = copyWith(defaultTheme, {
  colors: { primary: '#0A7D55', onPrimary: '#FFFFFF', focus: '#0A7D55', link: '#0A7D55' },
});
const brandDark = copyWith(darkTheme, {
  colors: { primary: '#5FD3A8', onPrimary: '#04241A', focus: '#5FD3A8', link: '#5FD3A8' },
});

<SyzygyThemeProvider lightTheme={brandLight} darkTheme={brandDark}>
  <App />
</SyzygyThemeProvider>;
```

Define the themes outside your component so they keep the same identity between renders.
`primaryMuted` and `primarySubtle` are the tints of the primary colour; override them too if you use them.

A single `theme={...}` prop fixes the theme and wins over `lightTheme` and `darkTheme`.

### Built-in themes

| Name | Description |
|------|-------------|
| `defaultTheme` | Light theme |
| `darkTheme` | Dark theme |
| `highContrastTheme` | Higher contrast for accessibility; sharp radii |

Their colours are generated from the shared Syzygy token file.

### Runtime theme switching

```tsx
import { useSyzygyTheme, darkTheme, defaultTheme } from 'syzygy-ui-rn';

function ThemeToggle() {
  const { theme, setTheme } = useSyzygyTheme();
  return (
    <Button
      title="Toggle"
      onPress={() => setTheme(theme === defaultTheme ? darkTheme : defaultTheme)}
    />
  );
}
```

### Component-level overrides

Use `SyzygyThemeOverride` to apply a different theme to a subtree without affecting the global theme:

```tsx
import { SyzygyThemeOverride, highContrastTheme } from 'syzygy-ui-rn';

<SyzygyThemeOverride theme={highContrastTheme}>
  <MyAccessibleSection />
</SyzygyThemeOverride>
```

### `theme` prop

Every component accepts an optional `theme?: SyzygyTheme` prop. When provided it overrides the context theme for that component only:

```tsx
import { PrimaryButton, darkTheme } from 'syzygy-ui-rn';

<PrimaryButton title="Dark Button" onPress={...} theme={darkTheme} />
```

### `useSyzygyTheme()` hook

```tsx
import { useSyzygyTheme } from 'syzygy-ui-rn';

function MyComponent() {
  const { theme, setTheme } = useSyzygyTheme();
  return <View style={{ backgroundColor: theme.colors.surface }} />;
}
```

The hook returns `{ theme: SyzygyTheme; setTheme: (t: SyzygyTheme | null) => void }`. `setTheme(null)` goes back to the `theme` prop or the system.

### Built-in text

Override any built-in English string:

```tsx
<SyzygyThemeProvider strings={{ cancel: 'Abbrechen', retry: 'Erneut versuchen' }}>
```

See `SyzygyStrings` for the full list.

## Components

77 components across 9 categories, plus a set of `Animated`-driven transition helpers.

- **Buttons:** PrimaryButton, SecondaryButton, DestructiveButton, GhostButton, IconButton, FloatingActionButton (circular, elevated)
- **Inputs:** TextInput, SecureInput, SearchInput (debounced, with clear button and `AbortSignal`), ToggleSwitch, CheckboxInput, RadioButtonInput, SliderInput, Dropdown (`searchable` adds a filter field), SegmentedControl (single- or multi-select via `multiSelect`), QuantityStepper, TextArea, OTPInput (system autofill and paste), TagInput (chips via `Chip`), DatePickerField, TimePickerField (field/trigger only — RN core has no built-in date/time picker; consumer is responsible for rendering the picker UI), FormField (label/error/helper wrapper; optional validation rules), PasswordStrengthIndicator (live length + character-class heuristic), PhoneInput (tappable flag + dial-code prefix; exposes both formatted and raw-digits values; small real starter country list, overridable via `countries`), CurrencyInput (`Intl.NumberFormat` currency display, raw numeric value parsed back out)
- **Display:** Avatar, DividerLine, Chip, ListRow, SectionHeader, LazyImageView, FormattedDateText, PagedList, StarRatingView (tappable with `onRatingChanged`), CountBadge, AvatarGroup (overlapping stack with "+N" overflow), StatsCard (aka MetricCard; label + value + trend), PageControl (aka DotIndicator; read-only page-position dots, syncs with PagerView), Accordion (vertically stacked expandable sections; single-open by default, `allowMultipleOpen` for independent toggling), Timeline (aka ActivityFeed; connected dots/icons with title, subtitle, timestamp; `leading`/`trailing` alignment), ColorSwatch (circle/square color preview with optional label; `isSelected` border uses the `focus` token)
- **Feedback:** LoadingView, EmptyStateView, ToastView, ProgressBar, PullToRefresh, ErrorStateView, SyzygyErrorStateView, LoadStateView, ConnectivityBanner, SkeletonView (shape-aware shimmer placeholder), CircularProgress (determinate + indeterminate), InlineAlert (aka Banner; 4 variants using the `*Muted` tokens), Snackbar (auto-dismissing, optional action), NetworkStatusBanner (controlled/presentational — accepts `isOffline` rather than self-detecting; see cross-platform note below), ConfirmDialog (preset confirm/cancel modal built on ModalDialog; `isDestructive` tints the confirm button)
- **Overlay:** ModalDialog, BottomSheet, ActionSheet (bottom-anchored action list), Popover (anchored floating content), Tooltip (long-press label)
- **Navigation:** BackButton, TabBar, AppBar, SideMenu (aka Drawer), FloatingTabBar (floating pill; `showLabels={false}` for icons only), StepIndicator (aka WizardSteps), Breadcrumbs — presentational only; this library has no navigation dependency, so wire `onPress`/`onSelectionChange` into your own navigator
- **Cards:** CardView
- **Badges:** Badge
- **Layout:** KeyboardAvoidingScrollView, PagerView (swipeable paged content; `onPageChange` reports the current page index for local state or navigator wiring), AdaptiveStack (row above `breakpoint` width, column below), FlowLayout (wrapping row with consistent inter-item spacing), StickyHeader (via core `ScrollView`'s `stickyHeaderIndices`), SafeAreaWrapper (core-only best-effort safe-area inset wrapper — real `SafeAreaView` on iOS, `StatusBar.currentHeight` top-inset fallback on Android; no bottom-gesture-bar insets or precise cutout handling on Android — use `react-native-safe-area-context` if you need that), LabeledDivider (DividerLine segments flanking a centered/leading/trailing label)
- **Transitions:** `slideTransition`, `crossFadeTransition`, `slideVerticalTransition`, `modalPresentationTransition`, `scaleTransition`, `fadeThroughTransition` — `Animated`-driven style helpers

**PagerView — placement note**: PagerView is a presentational paged-content component, not a navigation element. It has been moved from **Navigation** to **Layout** for that reason — wire its `onPageChange` output into your own navigator if you want navigation semantics.

**NetworkStatusBanner**: React Native has no built-in connectivity API, so the banner is controlled — pass `isOffline` from your own network state (e.g. `@react-native-community/netinfo`).

## Foundation state, forms and tracking

Added in 3.5.7. Nothing is logged or tracked unless you pass a logger or analytics provider.

```tsx
<FormField label="Email" value={email} rules={[required, looksLikeEmail]} showErrors={submitted}>
  <TextInput label="" accessibilityLabel="Email" value={email} onChangeText={setEmail} />
</FormField>

<LoadStateView state={profile} retry={load} content={(p) => <Profile value={p} />} />
<ConnectivityBanner provider={connectivity} />
<PagedList state={orders} loadNext={loadNext} retry={retry} row={(o) => <OrderRow order={o} />} />

<PrimaryButton title="Save" onPress={save} trackingName="save_profile" analytics={analytics} />
```

- `LoadStateView` and `PagedList` take a Foundation `LoadState`; join pages with Foundation `appendPage`. `PagedList` scrolls by itself, so do not put it inside a `ScrollView`.
- `SyzygyErrorStateView` offers Retry only for errors Foundation calls retryable.
- `SyzygyDateFormatter` implements Foundation `DateFormatting`; set `locale` and `timeZone` if the device's are not wanted. Hermes has no relative-time formatter, so `relative` uses the `SyzygyStrings` text there.
- `formatPhoneNumber(number, dialCode)` groups a number for reading; `PhoneInput` uses it while the field is not focused.
- `LazyImageView` loads `http` and `https` addresses only and gives up after 15 seconds. It uses React Native's `Image`, so there is no size limit, and redirects are followed by the platform.

## Upgrading to 3.5.0

3.5.0 has breaking changes (colours, system dark mode, removed duplicate components). See the migration notes in [CHANGELOG.md](CHANGELOG.md).

## Design Tokens

All tokens live under `src/tokens/` and are consumed as plain objects — e.g. `spacing.md`, `getColors(scheme).primary`, `elevation.md`.

### Colors (`getColors(scheme)`)

Falls back to light for `'unspecified'`/`null`/`undefined`. Text placed on a colour uses the matching `on*` token (e.g. `onPrimary`). The values are generated from the shared Syzygy token file into `src/tokens/colorTokens.generated.ts`; do not edit that file.

### Typography (`fontSizes`, `fontWeights`, `lineHeights`)

| `fontSizes` | Value | | `lineHeights` | Value |
|---|---|---|---|---|
| `xs` | 12 | | `xs` | 16 |
| `sm` | 14 | | `sm` | 20 |
| `md` | 16 | | `md` | 22 |
| `lg` | 18 | | `lg` | 24 |
| `xl` | 22 | | `xl` | 28 |
| `xxl` | 28 | | `xxl` | 34 |
| `largeTitle` | 34 | | | |

`fontWeights`: `regular` (400) · `medium` (500) · `semibold` (600) · `bold` (700)

### Spacing (`spacing`)

| Token | Value |
|---|---|
| `xxs` | 2 |
| `xs` | 4 |
| `sm` | 8 |
| `md` | 16 |
| `lg` | 24 |
| `xl` | 32 |
| `xxl` | 48 |
| `xxxl` | 64 |

### Corner Radius (`radius`)

| Token | Value |
|---|---|
| `xs` | 2 |
| `sm` | 4 |
| `md` | 8 |
| `lg` | 16 |
| `xl` | 24 |
| `full` | 9999 (pill/capsule shapes) |

### Elevation (`elevation`)

Each level is one style object carrying both Android's `elevation` and iOS's `shadow*` props — spread directly onto a `View`'s style.

| Token | `elevation` | `shadowOpacity` | `shadowRadius` |
|---|---|---|---|
| `none` | 0 | 0 | 0 |
| `sm` | 2 | 0.10 | 2 |
| `md` | 4 | 0.15 | 4 |
| `lg` | 8 | 0.20 | 8 |

### Opacity (`opacity`)

| Token | Value |
|---|---|
| `disabled` | 0.38 |
| `secondary` | 0.60 |
| `overlay` | 0.54 |

### Border Width (`borderWidth`)

| Token | Value |
|---|---|
| `thin` | 0.5 |
| `regular` | 1 |
| `thick` | 2 |

### Icon Size (`iconSize`)

| Token | Value |
|---|---|
| `sm` | 16 |
| `md` | 20 |
| `lg` | 24 |
| `xl` | 32 |

### Animation (`duration`, `easing`)

| `duration` | ms | | `easing` | Maps to |
|---|---|---|---|---|
| `fast` | 150 | | `standard` | `Easing.inOut(Easing.ease)` |
| `normal` | 300 | | `decelerate` | `Easing.out(Easing.ease)` |
| `slow` | 500 | | `accelerate` | `Easing.in(Easing.ease)` |
| | | | `spring` | `{ damping: 15, stiffness: 150 }` (a spring config, not an `Easing` curve — for `Animated.spring()`) |

## Usage

```tsx
import { PrimaryButton, TextInput, Badge } from 'syzygy-ui-rn';

<PrimaryButton title="Get Started" onPress={() => {}} />
<TextInput label="Email" value={email} onChangeText={setEmail} />
<Badge text="New" variant="primary" />
```

See the [Components](#components) list above for everything else available.

## Contributing & Releases

### Making a release

1. Set the version in `package.json` and `syzygy.yml`, and add a `## [x.y.z]` entry to `CHANGELOG.md`.
2. Check the work:
   ```sh
   npm test
   npm run typecheck
   npm run lint
   ```
3. Merge to `main` and wait for CI to pass.
4. Push a bare version tag (no `v` prefix), for example `3.5.0`.

The release workflow checks that CI passed and that the tag, `syzygy.yml`, `package.json` and `CHANGELOG.md` agree, publishes to npm with OIDC trusted publishing (no tokens), then creates the GitHub release.

### Version format
Follow semver: `{major}.{minor}.{patch}`
- Patch: `1.0.1` — bug fixes
- Minor: `1.1.0` — new components or features
- Major: `2.0.0` — breaking changes

### Scripts

| Script | Description |
|--------|-------------|
| `npm run build` | Compile TypeScript to dist/ |
| `npm test` | Run Jest test suite |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint with auto-fix |
| `npm run typecheck` | Type check without emitting files |
| `npm run clean` | Remove dist/ and node_modules/ |
| `npm run reinstall` | Clean and reinstall all dependencies |

## License
MIT. Copyright (c) 2026 [Ayush Kumar Sethi](https://github.com/aks5686).
