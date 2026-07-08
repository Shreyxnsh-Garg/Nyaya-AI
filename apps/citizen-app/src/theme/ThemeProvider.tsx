import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { DarkTheme, DefaultTheme, ThemeProvider as NavigationThemeProvider } from '@react-navigation/native';

import { nyayaColors } from './colors';
import { nyayaElevation } from './elevation';
import { nyayaIcons } from './icons';
import { nyayaRadius } from './radius';
import { nyayaShadows } from './shadows';
import { nyayaSpacing } from './spacing';
import { nyayaTypography } from './typography';

type ThemeScheme = 'light' | 'dark';

type ThemeValue = {
  scheme: ThemeScheme;
  colors: typeof nyayaColors.light | typeof nyayaColors.dark;
  spacing: typeof nyayaSpacing;
  radius: typeof nyayaRadius;
  shadows: typeof nyayaShadows;
  elevation: typeof nyayaElevation;
  typography: typeof nyayaTypography;
  icons: typeof nyayaIcons;
};

const ThemeContext = createContext<ThemeValue | null>(null);

const createTheme = (scheme: ThemeScheme): ThemeValue => ({
  scheme,
  colors: scheme === 'dark' ? nyayaColors.dark : nyayaColors.light,
  spacing: nyayaSpacing,
  radius: nyayaRadius,
  shadows: nyayaShadows,
  elevation: nyayaElevation,
  typography: nyayaTypography,
  icons: nyayaIcons,
});

const navigationThemes = {
  light: {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: nyayaColors.light.background,
      card: nyayaColors.light.surface,
      text: nyayaColors.light.text,
      border: nyayaColors.light.border,
      primary: nyayaColors.light.primary,
      notification: nyayaColors.light.accent,
    },
  },
  dark: {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      background: nyayaColors.dark.background,
      card: nyayaColors.dark.surface,
      text: nyayaColors.dark.text,
      border: nyayaColors.dark.border,
      primary: nyayaColors.dark.primary,
      notification: nyayaColors.dark.accent,
    },
  },
} as const;

export function ThemeProvider({ children }: React.PropsWithChildren) {
  const colorScheme = useColorScheme();
  const theme = useMemo(() => createTheme(colorScheme === 'dark' ? 'dark' : 'light'), [colorScheme]);

  return (
    <ThemeContext.Provider value={theme}>
      <NavigationThemeProvider value={navigationThemes[theme.scheme]}>{children}</NavigationThemeProvider>
    </ThemeContext.Provider>
  );
}

export function useNyayaTheme() {
  const value = useContext(ThemeContext);

  if (!value) {
    throw new Error('useNyayaTheme must be used within ThemeProvider');
  }

  return value;
}