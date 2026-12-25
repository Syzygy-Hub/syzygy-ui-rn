import React from 'react';
import { Text } from 'react-native';
import { act } from 'react-test-renderer';

import { PrimaryButton } from '../components/buttons/PrimaryButton';
import {
  copyWith,
  darkTheme,
  darkThemeColors,
  defaultColors,
  defaultTheme,
  highContrastColors,
  highContrastTheme,
  scrimColor,
  SyzygyColors,
  SyzygyThemeProvider,
  useSyzygyTheme,
} from '../theme';
import { darkColors, lightColors, withAlpha } from '../tokens/colors';
import { colorTokens } from '../tokens/colorTokens.generated';
import { elevation } from '../tokens/elevation';

import { render, styleOf, update } from './helpers';

jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
  __esModule: true,
  default: jest.fn(() => 'light'),
}));
declare const __dirname: string;
const { readdirSync, readFileSync } = jest.requireActual('fs');
const path = jest.requireActual('path');

const scheme = jest.requireMock('react-native/Libraries/Utilities/useColorScheme')
  .default as jest.Mock;

beforeEach(() => scheme.mockReturnValue('light'));

const Probe = () => <Text>{useSyzygyTheme().theme.colors.primary}</Text>;
const primaryShown = (tree: ReturnType<typeof render>) => tree.root.findByType(Text).props.children;

describe('colour tokens', () => {
  it('theme values equal the generated values', () => {
    expect(defaultColors).toEqual(colorTokens.light);
    expect(darkThemeColors).toEqual(colorTokens.dark);
    expect(highContrastColors).toEqual(colorTokens.highContrast);
    expect(defaultTheme.colors).toBe(defaultColors);
    expect(darkTheme.colors).toBe(darkThemeColors);
    expect(highContrastTheme.colors).toBe(highContrastColors);
  });

  it('legacy tokens read from the generated values', () => {
    for (const [legacy, name] of [
      [lightColors, 'light'],
      [darkColors, 'dark'],
    ] as const) {
      const { overlayAlpha, ...tokens } = colorTokens[name];
      expect(legacy).toEqual({
        ...tokens,
        overlay: withAlpha(tokens.overlay, overlayAlpha),
        scrim: withAlpha(tokens.scrim, overlayAlpha),
      });
    }
    expect(elevation.md.shadowColor).toBe(colorTokens.light.overlay);
  });

  it('no component or theme file has its own hex or rgb colour', () => {
    const src = path.join(__dirname, '..');
    for (const folder of ['components', 'theme', 'tokens', 'utils', 'transitions']) {
      const files = readdirSync(path.join(src, folder), { recursive: true }) as string[];
      for (const file of files.filter((f) => /\.tsx?$/.test(f) && !f.includes('generated'))) {
        const code = readFileSync(path.join(src, folder, file), 'utf8');
        expect([file, code.match(/['"]#[0-9a-fA-F]{3,8}['"]|rgba?\(\d/g)]).toEqual([file, null]);
      }
    }
  });
});

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

describe.each<[string, SyzygyColors]>([
  ['light', defaultColors],
  ['dark', darkThemeColors],
  ['highContrast', highContrastColors],
])('%s readability', (_name, c) => {
  it('disabled labels are visible', () => {
    expect(contrast(c.textTertiary, c.surfaceTertiary)).toBeGreaterThanOrEqual(3);
  });
  it('snackbar, tooltip and snackbar action are readable', () => {
    expect(contrast(c.textInverse, c.textPrimary)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c.primaryMuted, c.textPrimary)).toBeGreaterThanOrEqual(4.5);
  });
  it('the scrim is translucent', () => {
    expect(scrimColor(c)).toBe(`rgba(0,0,0,${c.overlayAlpha})`);
    expect(c.overlayAlpha).toBeLessThan(1);
  });
});

describe('SyzygyThemeProvider', () => {
  it('follows the system setting and updates live', () => {
    const element = () => (
      <SyzygyThemeProvider>
        <Probe />
      </SyzygyThemeProvider>
    );
    const tree = render(element());
    expect(primaryShown(tree)).toBe(defaultColors.primary);
    scheme.mockReturnValue('dark');
    update(tree, element());
    expect(primaryShown(tree)).toBe(darkThemeColors.primary);
  });

  it('switches live between the app’s own light and dark themes', () => {
    const lightTheme = copyWith(defaultTheme, { colors: { primary: '#111111' } });
    const ownDark = copyWith(darkTheme, { colors: { primary: '#EEEEEE' } });
    const element = () => (
      <SyzygyThemeProvider lightTheme={lightTheme} darkTheme={ownDark}>
        <Probe />
      </SyzygyThemeProvider>
    );
    const tree = render(element());
    expect(primaryShown(tree)).toBe('#111111');
    scheme.mockReturnValue('dark');
    update(tree, element());
    expect(primaryShown(tree)).toBe('#EEEEEE');
    scheme.mockReturnValue('light');
    update(tree, element());
    expect(primaryShown(tree)).toBe('#111111');
  });

  it('a single explicit theme wins over lightTheme and darkTheme', () => {
    scheme.mockReturnValue('dark');
    const tree = render(
      <SyzygyThemeProvider theme={highContrastTheme} darkTheme={darkTheme}>
        <Probe />
      </SyzygyThemeProvider>,
    );
    expect(primaryShown(tree)).toBe(highContrastColors.primary);
  });

  it('follows the system setting without a provider', () => {
    scheme.mockReturnValue('dark');
    expect(primaryShown(render(<Probe />))).toBe(darkThemeColors.primary);
  });

  it('keeps an explicit theme in dark mode and follows changes to the prop', () => {
    scheme.mockReturnValue('dark');
    const element = (theme: typeof defaultTheme) => (
      <SyzygyThemeProvider theme={theme}>
        <Probe />
      </SyzygyThemeProvider>
    );
    const tree = render(element(defaultTheme));
    expect(primaryShown(tree)).toBe(defaultColors.primary);
    update(tree, element(highContrastTheme));
    expect(primaryShown(tree)).toBe(highContrastColors.primary);
  });

  it('setTheme(null) returns to the system theme', () => {
    let set!: ReturnType<typeof useSyzygyTheme>['setTheme'];
    const Control = () => {
      set = useSyzygyTheme().setTheme;
      return <Probe />;
    };
    const tree = render(
      <SyzygyThemeProvider>
        <Control />
      </SyzygyThemeProvider>,
    );
    act(() => set(darkTheme));
    expect(primaryShown(tree)).toBe(darkThemeColors.primary);
    act(() => set(null));
    expect(primaryShown(tree)).toBe(defaultColors.primary);
  });

  it('a custom theme reaches the components', () => {
    const custom = copyWith(defaultTheme, { colors: { primary: '#010203' } });
    const tree = render(
      <SyzygyThemeProvider theme={custom}>
        <PrimaryButton title="Go" onPress={() => {}} />
      </SyzygyThemeProvider>,
    );
    const button = tree.root.find(
      (node) => typeof node.type === 'string' && node.props.accessibilityRole === 'button',
    );
    expect(styleOf(button).backgroundColor).toBe('#010203');
  });

  it('copyWith replaces only what it is given', () => {
    const next = copyWith(defaultTheme, { spacing: { md: 20 } });
    expect(next.spacing).toEqual({ ...defaultTheme.spacing, md: 20 });
    expect(next.colors).toEqual(defaultTheme.colors);
    expect(defaultTheme.spacing.md).toBe(16);
  });
});
