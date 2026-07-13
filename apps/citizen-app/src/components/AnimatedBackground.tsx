import React, { useEffect } from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
  withDelay,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

import { nyayaColors } from '../theme/colors';

const { width, height } = Dimensions.get('window');

// 40 particles for a denser but subtle starfield/twinkle effect
const PARTICLES = Array.from({ length: 40 }).map((_, i) => ({
  id: i,
  size: Math.random() * 2.5 + 1.5,
  startX: Math.random() * width,
  delay: Math.random() * 8000,
  duration: Math.random() * 12000 + 20000,
  opacity: Math.random() * 0.4 + 0.1,
}));

function Particle({ particle }: { particle: any }) {
  const translateY = useSharedValue(height + 50);
  const translateX = useSharedValue(particle.startX);
  const opacity = useSharedValue(0);

  useEffect(() => {
    translateY.value = withDelay(
      particle.delay,
      withRepeat(
        withTiming(-50, {
          duration: particle.duration,
          easing: Easing.linear,
        }),
        -1,
        false
      )
    );

    translateX.value = withDelay(
      particle.delay,
      withRepeat(
        withSequence(
          withTiming(particle.startX + 30, { duration: particle.duration / 2, easing: Easing.inOut(Easing.sin) }),
          withTiming(particle.startX - 30, { duration: particle.duration / 2, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        true
      )
    );

    opacity.value = withDelay(
      particle.delay,
      withRepeat(
        withSequence(
          withTiming(particle.opacity, { duration: 3000, easing: Easing.inOut(Easing.ease) }),
          withTiming(particle.opacity, { duration: particle.duration - 6000 }),
          withTiming(0, { duration: 3000, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        false
      )
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }, { translateY: translateY.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        styles.particle,
        {
          width: particle.size,
          height: particle.size,
          borderRadius: particle.size / 2,
        },
        style,
      ]}
    />
  );
}

export function AnimatedBackground() {
  const orb1X = useSharedValue(0);
  const orb1Y = useSharedValue(0);
  const orb2X = useSharedValue(0);
  const orb2Y = useSharedValue(0);
  const breathingScale = useSharedValue(1);
  const breathingOpacity = useSharedValue(0.35);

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

    // Global breathing animation for the glass overlay
    breathingScale.value = withRepeat(
      withSequence(
        withTiming(1.02, { duration: 8000, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 8000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
    
    breathingOpacity.value = withRepeat(
      withSequence(
        withTiming(0.45, { duration: 8000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.35, { duration: 8000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, [orb1X, orb1Y, orb2X, orb2Y, breathingScale, breathingOpacity]);

  const orb1Style = useAnimatedStyle(() => ({
    transform: [{ translateX: orb1X.value }, { translateY: orb1Y.value }],
  }));

  const orb2Style = useAnimatedStyle(() => ({
    transform: [{ translateX: orb2X.value }, { translateY: orb2Y.value }],
  }));
  
  const glassStyle = useAnimatedStyle(() => ({
    transform: [{ scale: breathingScale.value }],
    backgroundColor: `rgba(11, 19, 43, ${breathingOpacity.value})`,
  }));

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {/* Deep Navy Base */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: nyayaColors.light.background }]} />

      {/* Subtle Orbs */}
      <Animated.View style={[styles.orb, styles.orb1, orb1Style]}>
        <LinearGradient
          colors={['rgba(212, 175, 55, 0.15)', 'transparent']}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <Animated.View style={[styles.orb, styles.orb2, orb2Style]}>
        <LinearGradient
          colors={['rgba(22, 33, 62, 0.9)', 'transparent']}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      {/* Particles Layer */}
      <View style={StyleSheet.absoluteFill}>
        {PARTICLES.map((p) => (
          <Particle key={p.id} particle={p} />
        ))}
      </View>

      {/* Glass Overlay to blend them with breathing effect */}
      <Animated.View style={[StyleSheet.absoluteFill, glassStyle]} />
    </View>
  );
}

const styles = StyleSheet.create({
  orb: {
    position: 'absolute',
    borderRadius: 9999,
  },
  orb1: {
    top: '-15%',
    left: '-25%',
    width: '90%',
    aspectRatio: 1,
  },
  orb2: {
    bottom: '-25%',
    right: '-15%',
    width: '100%',
    aspectRatio: 1,
  },
  particle: {
    position: 'absolute',
    backgroundColor: nyayaColors.light.accent,
    shadowColor: nyayaColors.light.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 6,
    elevation: 4,
  },
});
