import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { routes } from '../constants';
import { Card, ProgressStepper, PrimaryButton, Screen, SectionHeader, StatusBadge } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'ReviewCase'>;

export function ReviewCaseScreen({ navigation }: Props) {
  return (
    <Screen>
      <SectionHeader title="Review case" subtitle="A summary step before submission. Placeholder only." />
      <Card>
        <StatusBadge label="Ready for review" variant="success" />
        <Text style={styles.copy}>Case details, evidence, and next steps can be reviewed here later.</Text>
      </Card>
      <Card>
        <ProgressStepper steps={["Intake", "Evidence", "Review", "Submit"]} currentStep={2} />
      </Card>
      <View style={styles.actions}>
        <PrimaryButton label="Submit case" onPress={() => navigation.navigate(routes.submittedSuccessfully)} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  copy: {
    marginTop: nyayaSpacing.md,
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    lineHeight: nyayaTypography.lineHeight.sm,
  },
  actions: {
    marginTop: nyayaSpacing.lg,
  },
});