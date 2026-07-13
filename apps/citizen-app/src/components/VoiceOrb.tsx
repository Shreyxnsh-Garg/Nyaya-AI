import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing, withSequence } from 'react-native-reanimated';

import { nyayaColors } from '../theme/colors';
import { nyayaRadius } from '../theme/radius';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';

type VoiceOrbProps = {
  label?: string;
  active?: boolean;
};

export function VoiceOrb({ label = 'Listening placeholder', active = true }: VoiceOrbProps) {
  const pulseScale = useSharedValue(1);
  const pulseOpacity = useSharedValue(1);

  useEffect(() => {
    if (active) {
      pulseScale.value = withRepeat(
        withSequence(
          withTiming(1.12, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.ease) })
        ),
        -1, // Infinite
        true
      );
      pulseOpacity.value = withRepeat(
        withSequence(
          withTiming(0.6, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      );
    } else {
      pulseScale.value = withTiming(1, { duration: 300 });
      pulseOpacity.value = withTiming(1, { duration: 300 });
    }
  }, [active]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: pulseScale.value }],
      opacity: pulseOpacity.value,
    };
  });

  return (
    <View style={styles.container} accessibilityRole="image" accessibilityLabel={label}>
      <Animated.View style={[styles.orb, animatedStyle]} />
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