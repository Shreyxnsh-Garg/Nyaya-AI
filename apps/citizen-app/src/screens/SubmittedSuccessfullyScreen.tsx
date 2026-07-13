import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { routes } from '../constants';
import { Card, PrimaryButton, Screen, StatusBadge } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'SubmittedSuccessfully'>;

export function SubmittedSuccessfullyScreen({ navigation }: Props) {
  return (
    <Screen centered>
      <Card>
        <StatusBadge label="Submitted successfully" variant="success" />
        <Text style={styles.title}>Your case is ready for the next step.</Text>
        <Text style={styles.copy}>Your request has been securely submitted to the system. You will receive updates as an officer reviews your case.</Text>
      </Card>
      <View style={styles.actions}>
        <PrimaryButton label="Track case" onPress={() => navigation.navigate(routes.mainTabs, { screen: routes.trackCase })} />
        <View style={{ height: 16 }} />
        <PrimaryButton label="Go to Dashboard" onPress={() => navigation.navigate(routes.mainTabs, { screen: routes.homeDashboard })} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: nyayaSpacing.md,
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.xl,
    lineHeight: nyayaTypography.lineHeight.xl,
    fontWeight: nyayaTypography.weight.bold,
    textAlign: 'center',
  },
  copy: {
    marginTop: nyayaSpacing.sm,
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    lineHeight: nyayaTypography.lineHeight.sm,
    textAlign: 'center',
  },
  actions: {
    marginTop: nyayaSpacing.lg,
  },
});