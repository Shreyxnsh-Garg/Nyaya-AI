import { Platform } from 'react-native';

const shadow = (opacity: number, radius: number, y: number) =>
  Platform.select({
    web: {
      boxShadow: `0px ${y}px ${radius}px rgba(11, 19, 43, ${opacity})`,
    },
    ios: {
      boxShadow: `0px ${y}px ${radius}px rgba(11, 19, 43, ${opacity})`,
    },
    android: {
      elevation: Math.max(1, Math.round(y + radius / 2)),
    },
    default: {},
  });

export const nyayaShadows = {
  card: shadow(0.2, 12, 4),
  floating: shadow(0.25, 20, 8),
  modal: shadow(0.3, 30, 12),
} as const;
