import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { routes } from '../constants';
import { Card, PrimaryButton, Screen, SectionHeader, StatusBadge } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'LanguageSelection'>;

export function LanguageSelectionScreen({ navigation }: Props) {
  return (
    <Screen>
      <SectionHeader title="Choose language" subtitle="Placeholder selection for a multilingual legal journey." />
      <Card>
        <View style={styles.row}>
          <StatusBadge label="English" variant="info" />
          <StatusBadge label="हिंदी" variant="neutral" />
          <StatusBadge label="मराठी" variant="neutral" />
        </View>
        <Text style={styles.copy}>The final product can support more languages. This screen is a layout placeholder only.</Text>
      </Card>
      <View style={styles.actions}>
        <PrimaryButton label="Continue" onPress={() => navigation.navigate(routes.chooseRole)} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: nyayaSpacing.sm,
  },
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