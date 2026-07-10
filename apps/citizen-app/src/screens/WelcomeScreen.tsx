import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { routes } from '../constants';
import { BrandMark, Card, PrimaryButton, Screen, SectionHeader } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import { useResponsiveLayout } from '../hooks';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

export function WelcomeScreen({ navigation }: Props) {
  const { isDesktop } = useResponsiveLayout();

  return (
    <Screen centered variant="immersive">
      <View style={[styles.layout, isDesktop && styles.layoutDesktop]}>
        <View style={styles.heroColumn}>
          <BrandMark size={96} />
          <SectionHeader
            eyebrow="Welcome"
            title="Let’s get you started"
            subtitle="A calm first step before the legal help experience begins."
          />
        </View>

        <Card variant="dark">
          <View style={styles.cardContent}>
            <Text style={styles.copy}>
              Nyaya AI helps citizens understand rights, prepare a case, and move forward with confidence. The onboarding flow stays clear, premium, and easy to follow.
            </Text>
            <View style={styles.actions}>
              <PrimaryButton label="Continue" onPress={() => navigation.navigate(routes.mainTabs)} />
            </View>
          </View>
        </Card>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  layout: {
    width: '100%',
    gap: nyayaSpacing.xl,
  },
  layoutDesktop: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  heroColumn: {
    flex: 0.9,
    gap: nyayaSpacing.lg,
    justifyContent: 'center',
  },
  cardContent: {
    gap: nyayaSpacing.lg,
    justifyContent: 'center',
    minHeight: 280,
  },
  copy: {
    color: nyayaColors.light.textOnDarkSecondary,
    fontSize: nyayaTypography.size.lg,
    lineHeight: nyayaTypography.lineHeight.xl,
    fontFamily: nyayaTypography.fontFamily.regular,
  },
  actions: {
    marginTop: nyayaSpacing.sm,
  },
});