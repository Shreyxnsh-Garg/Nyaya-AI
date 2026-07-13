import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

import { nyayaColors } from '../theme/colors';
import { nyayaRadius } from '../theme/radius';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaShadows } from '../theme/shadows';

type CardProps = React.PropsWithChildren<{
  padded?: boolean;
  variant?: 'surface' | 'tinted' | 'dark';
  style?: any;
}>;

export function Card({ children, padded = true, variant = 'surface', style }: CardProps) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 220,
      useNativeDriver: false,
    }).start();
  }, [opacity]);

  const backgroundColor =
    variant === 'dark'
      ? nyayaColors.light.backgroundSoft
      : variant === 'tinted'
        ? nyayaColors.light.surfaceSoft
        : nyayaColors.light.surface;

  return (
    <Animated.View style={[{ opacity }, style]}>
      <View
        style={[
          styles.card,
          {
            backgroundColor,
            borderColor: variant === 'dark' ? 'rgba(255,255,255,0.08)' : nyayaColors.light.border,
          },
          padded && styles.padded,
          { flex: 1 }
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
  padded: {
    padding: nyayaSpacing.lg, // 20px - standard card inner padding from design reference
  },
});
