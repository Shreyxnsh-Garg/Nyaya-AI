import { Platform } from 'react-native';

const shadow = (opacity: number, radius: number, y: number) =>
  Platform.select({
    ios: {
      shadowColor: '#0F172A',
      shadowOpacity: opacity,
      shadowRadius: radius,
      shadowOffset: { width: 0, height: y },
    },
    android: {
      elevation: Math.max(1, Math.round(y + radius / 2)),
    },
    default: {},
  });

export const nyayaShadows = {
  card: shadow(0.08, 12, 4),
  floating: shadow(0.14, 18, 8),
  modal: shadow(0.18, 24, 12),
} as const;