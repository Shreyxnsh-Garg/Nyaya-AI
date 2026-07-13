import React, { useEffect } from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Animated, { 
  FadeIn, 
  FadeInDown, 
  ZoomIn, 
  withTiming, 
  withSequence, 
  withDelay, 
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  Easing
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

import { routes } from '../constants';
import { BrandMark, Screen } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import type { RootStackParamList } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

const { width, height } = Dimensions.get('window');

// Premium particle component
function Particle({ delay, startX, startY, endX, endY, scale, duration }: any) {
  const tX = useSharedValue(startX);
  const tY = useSharedValue(startY);
  const opacity = useSharedValue(0);

  useEffect(() => {
    tX.value = withDelay(delay, withTiming(endX, { duration, easing: Easing.out(Easing.ease) }));
    tY.value = withDelay(delay, withTiming(endY, { duration, easing: Easing.out(Easing.ease) }));
    opacity.value = withDelay(
      delay, 
      withSequence(
        withTiming(0.8, { duration: duration * 0.2 }),
        withTiming(0.8, { duration: duration * 0.6 }),
        withTiming(0, { duration: duration * 0.2 })
      )
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: tX.value }, { translateY: tY.value }, { scale }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.particle, style]} />
  );
}

export function SplashScreen({ navigation }: Props) {
  const { t } = useLanguage();
  const waveTranslation = useSharedValue(-width);
  const logoScale = useSharedValue(0.9);
  
  useEffect(() => {
    // Elegant slow wave
    waveTranslation.value = withTiming(width * 2, { duration: 6000, easing: Easing.inOut(Easing.cubic) });
    
    // Very subtle continuous scale on logo
    logoScale.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 3500, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.95, { duration: 3500, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );

    // Navigate to next screen after 7.5 seconds
    const timer = setTimeout(() => {
      navigation.replace(routes.languageSelection);
    }, 7500);

    return () => clearTimeout(timer);
  }, [navigation, waveTranslation, logoScale]);

  const waveStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: waveTranslation.value }, { rotate: '25deg' }],
  }));

  const logoStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logoScale.value }],
  }));

  // Generate 12 premium ambient particles
  const particles = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    delay: Math.random() * 2000,
    startX: Math.random() * width,
    startY: height + 50,
    endX: Math.random() * width + (Math.random() > 0.5 ? 200 : -200),
    endY: Math.random() * height * 0.3, // float up to upper third
    scale: 0.5 + Math.random() * 1.5,
    duration: 5000 + Math.random() * 3000,
  }));

  return (
    <Screen centered variant="immersive" hideBackButton>
      <View style={styles.container}>
        
        {/* Subtle moving golden light streaks */}
        <Animated.View style={[styles.waveContainer, waveStyle]}>
          <LinearGradient
            colors={['rgba(212, 175, 55, 0)', 'rgba(212, 175, 55, 0.1)', 'rgba(212, 175, 55, 0)']}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>
        
        {/* Particles */}
        <View style={styles.particlesLayer} pointerEvents="none">
          {particles.map(p => <Particle key={p.id} {...p} />)}
        </View>

        <Animated.View entering={ZoomIn.duration(1500).delay(400)} style={[styles.heroCopy, logoStyle]}>
          <View style={styles.glowContainer}>
            <View style={styles.logoGlow} />
            <BrandMark size={200} />
          </View>
          
          <Animated.Text entering={FadeInDown.duration(1500).delay(1500)} style={styles.subtitle}>
            {t('splash.subtitle')}
          </Animated.Text>
        </Animated.View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  waveContainer: {
    position: 'absolute',
    top: -height * 0.5,
    bottom: -height * 0.5,
    width: 800,
    zIndex: 1,
  },
  particlesLayer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 2,
  },
  particle: {
    position: 'absolute',
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: nyayaColors.light.primary,
    boxShadow: '0px 0px 8px rgba(212, 175, 55, 0.9)',
  },
  glowContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoGlow: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    boxShadow: '0px 0px 80px rgba(212, 175, 55, 0.4)',
  },
  heroCopy: {
    alignItems: 'center',
    gap: nyayaSpacing.lg,
    paddingVertical: 40,
    zIndex: 10,
  },
  subtitle: {
    color: nyayaColors.light.textOnDarkSecondary,
    fontSize: 18,
    lineHeight: 28,
    textAlign: 'center',
    maxWidth: 400,
    fontFamily: 'Outfit-Regular',
    marginTop: 24,
    opacity: 0.9,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
});
