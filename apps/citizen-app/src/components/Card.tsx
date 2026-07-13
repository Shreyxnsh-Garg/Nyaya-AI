import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';

import { nyayaColors } from '../theme/colors';
import { nyayaRadius } from '../theme/radius';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaShadows } from '../theme/shadows';

type CardProps = React.PropsWithChildren<{
  padded?: boolean;
  variant?: 'surface' | 'tinted' | 'dark' | 'glass';
  style?: any;
  delay?: number;
}>;

export function Card({ children, padded = true, variant = 'surface', style, delay = 0 }: CardProps) {
  let backgroundColor: string = nyayaColors.light.surface;
  let borderColor: string = nyayaColors.light.border;

  if (variant === 'dark') {
    backgroundColor = nyayaColors.light.backgroundSoft;
    borderColor = 'rgba(255,255,255,0.08)';
  } else if (variant === 'tinted') {
    backgroundColor = nyayaColors.light.surfaceSoft;
  } else if (variant === 'glass') {
    backgroundColor = 'rgba(28, 37, 65, 0.7)';
    borderColor = 'rgba(212, 175, 55, 0.2)';
  }

  return (
    <Animated.View entering={FadeInUp.duration(600).delay(delay)} style={[style, { flex: style?.flex }]}>
      <View
        style={[
          styles.card,
          {
            backgroundColor,
            borderColor,
          },
          variant === 'glass' && styles.glassCard,
          padded && styles.padded,
        ]}
      >
        {children}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: nyayaRadius.md, // 16px - premium smooth medium-large radius from design reference
    borderWidth: 1,
    ...nyayaShadows.card, // soft, high-blur, low-opacity navy shadow
  },
  glassCard: {
    boxShadow: '0px 12px 32px rgba(11, 19, 43, 0.4)',
    elevation: 6,
  },
  padded: {
    padding: nyayaSpacing.lg, // 20px - standard card inner padding from design reference
  },
});
