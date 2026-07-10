import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { nyayaColors } from '../theme/colors';
import { nyayaRadius } from '../theme/radius';
import { useNyayaTheme } from '../theme';
import { useResponsiveLayout } from '../hooks';

type ScreenProps = React.PropsWithChildren<{
  centered?: boolean;
  variant?: 'default' | 'immersive' | 'dashboard';
}>;

export function Screen({ children, centered = false, variant = 'default' }: ScreenProps) {
  const theme = useNyayaTheme();
  const { pagePadding, contentMaxWidth, isDesktop } = useResponsiveLayout();

  const isDashboard = variant === 'dashboard';

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.colors.background }]}>
      <LinearGradient
        colors={[theme.colors.background, nyayaColors.light.backgroundSoft]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={[styles.glow, styles.glowOne]} />
      <View style={[styles.glow, styles.glowTwo]} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          {
            paddingHorizontal: pagePadding,
            paddingVertical: isDesktop ? theme.spacing.xl : theme.spacing.lg,
          },
          centered && styles.centered,
          !isDashboard && contentMaxWidth ? { alignItems: 'center' } : null,
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View
          style={[
            styles.inner,
            !isDashboard && contentMaxWidth ? { width: '100%', maxWidth: contentMaxWidth } : styles.fullWidth,
          ]}
        >
          {children}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scroll: { flex: 1 },
  content: { flexGrow: 1 },
  centered: { justifyContent: 'center' },
  inner: { flex: 1 },
  fullWidth: { width: '100%' },
  glow: {
    position: 'absolute',
    width: 320,
    height: 320,
    borderRadius: nyayaRadius.pill,
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
  },
  glowOne: {
    top: -100,
    right: -120,
  },
  glowTwo: {
    bottom: -120,
    left: -140,
    backgroundColor: 'rgba(29, 78, 216, 0.10)',
  },
});