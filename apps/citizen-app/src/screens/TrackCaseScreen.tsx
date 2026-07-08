import React from 'react';
import { StyleSheet, Text } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

import { Card, EmptyState, Screen, SectionHeader } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaTypography } from '../theme/typography';
import type { MainTabParamList } from '../types';

type Props = BottomTabScreenProps<MainTabParamList, 'TrackCase'>;

export function TrackCaseScreen(_props: Props) {
  return (
    <Screen>
      <SectionHeader title="Track case" subtitle="Timeline placeholder for status updates and document progress." />
      <Card>
        <Text style={styles.copy}>A future version can show milestones, officer comments, and submitted documents.</Text>
      </Card>
      <Card>
        <EmptyState title="No case selected" description="A reference search and case timeline can be added here later." />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  copy: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    lineHeight: nyayaTypography.lineHeight.sm,
  },
});