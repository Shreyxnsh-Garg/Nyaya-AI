import React from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

import { nyayaColors } from '../theme/colors';
import { nyayaRadius } from '../theme/radius';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import { usePulseAnimation } from '../hooks';

type VoiceOrbProps = {
  label?: string;
  active?: boolean;
};

export function VoiceOrb({ label = 'Listening placeholder', active = true }: VoiceOrbProps) {
  const pulse = usePulseAnimation(active);

  const scale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.08] });
  const opacity = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] });

  return (
    <View style={styles.container} accessibilityRole="image" accessibilityLabel={label}>
      <Animated.View style={[styles.orb, { transform: [{ scale }], opacity }]} />
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: nyayaSpacing.md,
    paddingVertical: nyayaSpacing.lg,
  },
  orb: {
    width: 112,
    height: 112,
    borderRadius: nyayaRadius.pill,
    backgroundColor: nyayaColors.light.primarySoft,
    borderWidth: 1,
    borderColor: nyayaColors.light.primary,
  },
  label: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    lineHeight: nyayaTypography.lineHeight.sm,
  },
});