import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { routes } from '../constants';
import { Card, PrimaryButton, Screen, SecondaryButton, SectionHeader } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'ChooseRole'>;

export function ChooseRoleScreen({ navigation }: Props) {
  return (
    <Screen>
      <SectionHeader title="Choose your role" subtitle="A simple entry point for citizens and legal aid officers." />
      <View style={styles.grid}>
        <Card>
          <Text style={styles.roleTitle}>Citizen</Text>
          <Text style={styles.roleCopy}>For people seeking legal help, complaint guidance, and case tracking.</Text>
          <PrimaryButton label="Continue as Citizen" onPress={() => navigation.navigate(routes.welcome)} />
        </Card>
        <Card>
          <Text style={styles.roleTitle}>Legal Aid Officer</Text>
          <Text style={styles.roleCopy}>For reviewing cases and coordinating support in the future dashboard flow.</Text>
          <SecondaryButton label="Continue as Officer" onPress={() => navigation.navigate(routes.welcome)} />
        </Card>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: {
    gap: nyayaSpacing.lg,
  },
  roleTitle: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.xl,
    lineHeight: nyayaTypography.lineHeight.xl,
    fontWeight: nyayaTypography.weight.bold,
  },
  roleCopy: {
    marginVertical: nyayaSpacing.sm,
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    lineHeight: nyayaTypography.lineHeight.sm,
  },
});