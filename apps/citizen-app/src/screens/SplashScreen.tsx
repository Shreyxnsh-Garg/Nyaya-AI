import React from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { appInfo, routes } from '../constants';
import { BrandMark, Card, PrimaryButton, Screen, StatusBadge } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import { useFadeIn } from '../hooks';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export function SplashScreen({ navigation }: Props) {
  const { opacity, translateY } = useFadeIn(300);

  return (
    <Screen centered variant="immersive">
      <Animated.View style={[styles.shell, { opacity, transform: [{ translateY }] }]}>
        <View style={styles.heroCopy}>

    <BrandMark size={180} />

    <Text style={styles.subtitle}>
        Helping every citizen understand their rights,
        prepare legal documents and track their case with confidence.
    </Text>

    <PrimaryButton
        label="Get Started"
        onPress={() => navigation.navigate(routes.languageSelection)}
    />

</View>

        
      </Animated.View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  shell: {
    width: '100%',
    flexDirection: 'column',
  gap:48,
  },
  heroCopy: {
    alignItems: 'center',
    gap: nyayaSpacing.lg,
    paddingVertical: 40,
  },
  title: {
    color: nyayaColors.light.textOnDark,
    fontSize: nyayaTypography.size.display,
    lineHeight: nyayaTypography.lineHeight.display,
    fontWeight: nyayaTypography.weight.bold,
    textAlign: 'center',
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  subtitle: {
    color: nyayaColors.light.textOnDarkSecondary,
    fontSize: nyayaTypography.size.lg,
    lineHeight: nyayaTypography.lineHeight.lg,
    textAlign: 'center',
    maxWidth: 640,
    fontFamily: nyayaTypography.fontFamily.regular,
  },
  actions: {
    marginTop: nyayaSpacing.sm,
  },
  infoPanel: {
    paddingVertical: nyayaSpacing.xs,
    gap: nyayaSpacing.md,
  },
  infoTitle: {
    color: nyayaColors.light.textOnDark,
    fontSize: nyayaTypography.size.xl,
    lineHeight: nyayaTypography.lineHeight.xl,
    fontFamily: nyayaTypography.fontFamily.bold,
    fontWeight: nyayaTypography.weight.bold,
  },
  infoCopy: {
    color: nyayaColors.light.textOnDarkSecondary,
    fontSize: nyayaTypography.size.md,
    lineHeight: nyayaTypography.lineHeight.lg,
    fontFamily: nyayaTypography.fontFamily.regular,
  },
  infoPills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: nyayaSpacing.sm,
  },
});