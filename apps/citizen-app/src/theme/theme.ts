import { nyayaColors } from './colors';
import { nyayaElevation } from './elevation';
import { nyayaIcons } from './icons';
import { nyayaRadius } from './radius';
import { nyayaShadows } from './shadows';
import { nyayaSpacing } from './spacing';
import { nyayaTypography } from './typography';

export const nyayaTheme = {
  colors: nyayaColors.light,
  spacing: nyayaSpacing,
  radius: nyayaRadius,
  shadows: nyayaShadows,
  elevation: nyayaElevation,
  typography: nyayaTypography,
  icons: nyayaIcons,
} as const;

export type NyayaTheme = typeof nyayaTheme;