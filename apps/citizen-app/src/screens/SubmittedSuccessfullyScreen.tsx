import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Dimensions } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Animated, { FadeIn, FadeInDown, FadeInUp, useSharedValue, useAnimatedStyle, withSpring, withTiming, withDelay, Easing, ZoomIn } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { routes } from '../constants';
import { Card, PrimaryButton, SecondaryButton, Screen } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import { nyayaRadius } from '../theme/radius';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'SubmittedSuccessfully'>;

const { width } = Dimensions.get('window');

function CelebrationParticles() {
  const particles = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    angle: (Math.PI * 2 * i) / 20,
    distance: Math.random() * 100 + 50,
    delay: Math.random() * 200,
    size: Math.random() * 6 + 4,
  }));

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {particles.map((p) => {
        const x = useSharedValue(0);
        const y = useSharedValue(0);
        const opacity = useSharedValue(0);
        const scale = useSharedValue(0);

        useEffect(() => {
          x.value = withDelay(p.delay + 300, withTiming(Math.cos(p.angle) * p.distance, { duration: 800, easing: Easing.out(Easing.cubic) }));
          y.value = withDelay(p.delay + 300, withTiming(Math.sin(p.angle) * p.distance, { duration: 800, easing: Easing.out(Easing.cubic) }));
          opacity.value = withDelay(p.delay + 300, withTiming(1, { duration: 200 }, () => {
            opacity.value = withTiming(0, { duration: 600 });
          }));
          scale.value = withDelay(p.delay + 300, withTiming(1, { duration: 400 }));
        }, []);

        const style = useAnimatedStyle(() => ({
          transform: [{ translateX: x.value }, { translateY: y.value }, { scale: scale.value }],
          opacity: opacity.value,
        }));

        return (
          <Animated.View
            key={p.id}
            style={[
              {
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: p.size,
                height: p.size,
                borderRadius: p.size / 2,
                backgroundColor: nyayaColors.light.accent,
                shadowColor: nyayaColors.light.accent,
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 0.8,
                shadowRadius: 4,
              },
              style,
            ]}
          />
        );
      })}
    </View>
  );
}

export function SubmittedSuccessfullyScreen({ navigation }: Props) {
  const checkScale = useSharedValue(0);

  useEffect(() => {
    checkScale.value = withDelay(100, withSpring(1, { damping: 12, stiffness: 90 }));
  }, []);

  const checkStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkScale.value }],
  }));

  return (
    <Screen centered>
      <View style={styles.container}>
        
        {/* Animated Checkmark Area */}
        <View style={styles.iconContainer}>
          <Animated.View style={[styles.iconCircle, checkStyle]}>
            <LinearGradient
              colors={['#22C55E', '#16A34A']}
              style={StyleSheet.absoluteFill}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            />
            <Ionicons name="checkmark" size={64} color="#FFF" />
          </Animated.View>
          <CelebrationParticles />
        </View>

        <Animated.View entering={FadeInDown.duration(800).delay(400)}>
          <Card variant="glass" style={styles.card}>
            <Text style={styles.statusLabel}>SUBMITTED SUCCESSFULLY</Text>
            <Text style={styles.title}>Your case is ready for the next step.</Text>
            <Text style={styles.copy}>
              Your request has been securely submitted to the system. You will receive updates as an officer reviews your case.
            </Text>
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInUp.duration(800).delay(600)} style={styles.actions}>
          <PrimaryButton 
            label="Track Case Status" 
            icon="analytics"
            onPress={() => navigation.navigate(routes.mainTabs, { screen: routes.trackCase })} 
          />
          <View style={{ height: nyayaSpacing.md }} />
          <SecondaryButton 
            label="Return to Dashboard" 
            onPress={() => navigation.navigate(routes.mainTabs, { screen: routes.homeDashboard })} 
          />
        </Animated.View>

      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
  },
  iconContainer: {
    width: 140,
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: nyayaSpacing.xl,
    position: 'relative',
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    shadowColor: '#22C55E',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
    zIndex: 2,
  },
  card: {
    alignItems: 'center',
    padding: nyayaSpacing.xl,
    width: '100%',
  },
  statusLabel: {
    color: nyayaColors.light.success,
    fontSize: nyayaTypography.size.sm,
    fontFamily: nyayaTypography.fontFamily.bold,
    letterSpacing: 1.5,
    marginBottom: nyayaSpacing.sm,
  },
  title: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.xl,
    lineHeight: nyayaTypography.lineHeight.xl,
    fontFamily: nyayaTypography.fontFamily.bold,
    textAlign: 'center',
  },
  copy: {
    marginTop: nyayaSpacing.md,
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.md,
    lineHeight: nyayaTypography.lineHeight.md,
    textAlign: 'center',
    fontFamily: nyayaTypography.fontFamily.regular,
  },
  actions: {
    marginTop: nyayaSpacing.xxl,
    width: '100%',
  },
});