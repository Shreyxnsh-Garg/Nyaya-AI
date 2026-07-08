import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

import { Card, Screen, SectionHeader, StatusBadge } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import type { MainTabParamList } from '../types';

type Props = BottomTabScreenProps<MainTabParamList, 'Profile'>;

export function ProfileScreen(_props: Props) {
  return (
    <Screen>
      <SectionHeader title="Profile" subtitle="Placeholder profile for accessibility, identity, and preferences." />
      <Card>
        <View style={styles.row}>
          <StatusBadge label="Basic profile" variant="neutral" />
          <Text style={styles.copy}>Future fields can include language, consent, and contact preferences.</Text>
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: nyayaSpacing.md,
  },
  copy: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    lineHeight: nyayaTypography.lineHeight.sm,
  },
});