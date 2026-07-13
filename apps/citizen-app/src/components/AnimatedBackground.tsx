import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

import { nyayaColors } from '../theme/colors';

export function AnimatedBackground() {
  const orb1X = useSharedValue(0);
  const orb1Y = useSharedValue(0);
  const orb2X = useSharedValue(0);
  const orb2Y = useSharedValue(0);

  useEffect(() => {
    // Very subtle, slow movement
    orb1X.value = withRepeat(
      withSequence(
        withTiming(30, { duration: 12000, easing: Easing.inOut(Easing.ease) }),
        withTiming(-20, { duration: 15000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 10000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
    orb1Y.value = withRepeat(
      withSequence(
        withTiming(40, { duration: 14000, easing: Easing.inOut(Easing.ease) }),
        withTiming(-10, { duration: 11000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 13000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );

    orb2X.value = withRepeat(
      withSequence(
        withTiming(-40, { duration: 15000, easing: Easing.inOut(Easing.ease) }),
        withTiming(20, { duration: 12000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 14000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
    orb2Y.value = withRepeat(
      withSequence(
        withTiming(-30, { duration: 13000, easing: Easing.inOut(Easing.ease) }),
        withTiming(25, { duration: 16000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 11000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, [orb1X, orb1Y, orb2X, orb2Y]);

  const orb1Style = useAnimatedStyle(() => ({
    transform: [{ translateX: orb1X.value }, { translateY: orb1Y.value }],
  }));

  const orb2Style = useAnimatedStyle(() => ({
    transform: [{ translateX: orb2X.value }, { translateY: orb2Y.value }],
  }));

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {/* Deep Navy Base */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: nyayaColors.light.background }]} />

      {/* Subtle Orbs */}
      <Animated.View style={[styles.orb, styles.orb1, orb1Style]}>
        <LinearGradient
          colors={['rgba(212, 175, 55, 0.08)', 'transparent']}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <Animated.View style={[styles.orb, styles.orb2, orb2Style]}>
        <LinearGradient
          colors={['rgba(28, 37, 65, 0.5)', 'transparent']}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      {/* Glass Overlay to blend them */}
      <View style={[StyleSheet.absoluteFill, styles.glassOverlay]} />
    </View>
  );
}

const styles = StyleSheet.create({
  orb: {
    position: 'absolute',
    borderRadius: 9999,
  },
  orb1: {
    top: '-10%',
    left: '-20%',
    width: '80%',
    aspectRatio: 1,
  },
  orb2: {
    bottom: '-20%',
    right: '-10%',
    width: '90%',
    aspectRatio: 1,
  },
  glassOverlay: {
    backgroundColor: 'rgba(11, 19, 43, 0.4)', // Frost layer
  },
});
