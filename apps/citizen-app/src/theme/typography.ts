import { Platform } from 'react-native';

export const nyayaTypography = {
  fontFamily: {
    regular: Platform.select({ ios: 'Poppins_400Regular', android: 'Poppins_400Regular', default: 'Poppins_400Regular' }),
    medium: Platform.select({ ios: 'Poppins_500Medium', android: 'Poppins_500Medium', default: 'Poppins_500Medium' }),
    semibold: Platform.select({ ios: 'Poppins_600SemiBold', android: 'Poppins_600SemiBold', default: 'Poppins_600SemiBold' }),
    bold: Platform.select({ ios: 'Poppins_700Bold', android: 'Poppins_700Bold', default: 'Poppins_700Bold' }),
  },
  size: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 28,
    display: 40,
  },
  lineHeight: {
    xs: 16,
    sm: 20,
    md: 24,
    lg: 28,
    xl: 30,
    xxl: 34,
    xxxl: 38,
    display: 48,
  },
  weight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
} as const;