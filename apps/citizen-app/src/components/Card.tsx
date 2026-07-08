import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

import { nyayaColors } from '../theme/colors';
import { nyayaRadius } from '../theme/radius';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaShadows } from '../theme/shadows';

type CardProps = React.PropsWithChildren<{
  padded?: boolean;
}>;

export function Card({ children, padded = true }: CardProps) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [opacity]);

  return (
    <Animated.View style={{ opacity }}>
      <View style={[styles.card, padded && styles.padded]}>{children}</View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: nyayaColors.light.surface,
    borderRadius: nyayaRadius.xl,
    borderWidth: 1,
    borderColor: nyayaColors.light.border,
    ...nyayaShadows.card,
  },
  padded: {
    padding: nyayaSpacing.lg,
  },
});