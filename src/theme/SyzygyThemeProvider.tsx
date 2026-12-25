import React, { createContext, useContext, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';

import { defaultStrings, SyzygyStrings } from './SyzygyStrings';
import { darkTheme as builtInDark, defaultTheme, SyzygyTheme } from './SyzygyTheme';

interface ThemeContextValue {
  theme: SyzygyTheme;
  /** Replaces the theme at runtime. Pass `null` to go back to the `theme` prop or the system. */
  setTheme: (theme: SyzygyTheme | null) => void;
}

const noop = () => {};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const StringsContext = createContext<SyzygyStrings>(defaultStrings);

export interface SyzygyThemeProviderProps {
  /** A fixed theme. When omitted the system light/dark setting is followed. */
  theme?: SyzygyTheme;
  /** Theme used in system light mode when `theme` is omitted. */
  lightTheme?: SyzygyTheme;
  /** Theme used in system dark mode when `theme` is omitted. */
  darkTheme?: SyzygyTheme;
  /** Replacements for the built-in English strings. */
  strings?: Partial<SyzygyStrings>;
  children: React.ReactNode;
}

export function SyzygyThemeProvider({
  theme,
  lightTheme = defaultTheme,
  darkTheme = builtInDark,
  strings,
  children,
}: SyzygyThemeProviderProps) {
  const scheme = useColorScheme();
  const [override, setTheme] = useState<SyzygyTheme | null>(null);
  const resolved = override ?? theme ?? (scheme === 'dark' ? darkTheme : lightTheme);
  const themeValue = useMemo(() => ({ theme: resolved, setTheme }), [resolved]);

  const parentStrings = useContext(StringsContext);
  const stringsValue = useMemo(
    () => (strings ? { ...parentStrings, ...strings } : parentStrings),
    [parentStrings, strings],
  );

  return (
    <StringsContext.Provider value={stringsValue}>
      <ThemeContext.Provider value={themeValue}>{children}</ThemeContext.Provider>
    </StringsContext.Provider>
  );
}

/** The current theme. Without a provider it follows the system light/dark setting. */
export function useSyzygyTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  const scheme = useColorScheme();
  return context ?? { theme: scheme === 'dark' ? builtInDark : defaultTheme, setTheme: noop };
}

export function useSyzygyStrings(): SyzygyStrings {
  return useContext(StringsContext);
}

/** Component-level theme override wrapper */
export function SyzygyThemeOverride({
  theme,
  children,
}: {
  theme: SyzygyTheme;
  children: React.ReactNode;
}) {
  const value = useMemo(() => ({ theme, setTheme: noop }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
