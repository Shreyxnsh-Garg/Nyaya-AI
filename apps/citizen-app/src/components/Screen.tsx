import React from 'react';
import { ScrollView, StyleSheet, View, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeIn } from 'react-native-reanimated';

import { nyayaColors } from '../theme/colors';
import { nyayaRadius } from '../theme/radius';
import { useNyayaTheme } from '../theme';
import { useResponsiveLayout } from '../hooks';
import { BackButton } from './buttons/BackButton';
import { AnimatedBackground } from './AnimatedBackground';

type ScreenProps = React.PropsWithChildren<{
  centered?: boolean;
  variant?: 'default' | 'immersive' | 'dashboard';
  hideBackButton?: boolean;
}>;

export function Screen({ children, centered = false, variant = 'default', hideBackButton = false }: ScreenProps) {
  const theme = useNyayaTheme();
  const { pagePadding, contentMaxWidth, isDesktop } = useResponsiveLayout();

  const isDashboard = variant === 'dashboard';
  const showBackButton = !hideBackButton && !isDashboard;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: nyayaColors.light.background }]}>
      <AnimatedBackground />
      
      {showBackButton && (
        <Animated.View entering={FadeIn.duration(400)} style={[styles.floatingBackButton, { left: Math.max(pagePadding, 24) }]}>
          <BackButton />
        </Animated.View>
      )}

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          {
            paddingHorizontal: pagePadding,
            paddingTop: showBackButton ? 96 : (isDesktop ? theme.spacing.xl : theme.spacing.lg),
            paddingBottom: isDesktop ? theme.spacing.xl : theme.spacing.lg,
          },
          centered && styles.centered,
          !isDashboard && contentMaxWidth ? { alignItems: 'center' } : null,
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View
          entering={FadeIn.duration(400)}
          style={[
            styles.inner,
            !isDashboard && contentMaxWidth ? { width: '100%', maxWidth: contentMaxWidth } : styles.fullWidth,
          ]}
        >
          {children}
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  floatingBackButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 12 : 24,
    zIndex: 100,
  },
  scroll: { flex: 1 },
  content: { flexGrow: 1 },
  centered: { justifyContent: 'center' },
  inner: { flex: 1 },
  fullWidth: { width: '100%' },
  glow: {
    position: 'absolute',
    width: '60%',
    height: '60%',
    minWidth: 400,
    minHeight: 400,
    borderRadius: 9999,
    backgroundColor: 'rgba(212, 175, 55, 0.05)',
  },
  glowOne: {
    top: '-20%',
    right: '-20%',
  },
  glowTwo: {
    bottom: '-20%',
    left: '-20%',
    backgroundColor: 'rgba(29, 78, 216, 0.06)',
  },
});