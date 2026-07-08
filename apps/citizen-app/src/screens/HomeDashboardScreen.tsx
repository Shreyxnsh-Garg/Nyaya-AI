import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

import { routes } from '../constants';
import { Card, ProgressStepper, PrimaryButton, Screen, SectionHeader, StatusBadge } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import type { MainTabParamList } from '../types';

type Props = BottomTabScreenProps<MainTabParamList, 'HomeDashboard'>;

export function HomeDashboardScreen({ navigation }: Props) {
  return (
    <Screen>
      <SectionHeader title="Home dashboard" subtitle="A calm, trusted entry point for legal support journeys." />
      <Card>
        <StatusBadge label="Case in progress" variant="warning" />
        <Text style={styles.title}>Guided support at every step</Text>
        <Text style={styles.copy}>Placeholder summary cards can later surface case status, language support, and document progress.</Text>
      </Card>
      <Card>
        <ProgressStepper steps={["Start", "Evidence", "Review", "Submit"]} currentStep={1} />
      </Card>
      <View style={styles.actions}>
        <PrimaryButton label="Start legal help" onPress={() => navigation.getParent()?.navigate(routes.startLegalHelp as never)} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: nyayaSpacing.sm,
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.xl,
    lineHeight: nyayaTypography.lineHeight.xl,
    fontWeight: nyayaTypography.weight.bold,
  },
  copy: {
    marginTop: nyayaSpacing.xs,
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    lineHeight: nyayaTypography.lineHeight.sm,
  },
  actions: {
    marginTop: nyayaSpacing.lg,
  },
});