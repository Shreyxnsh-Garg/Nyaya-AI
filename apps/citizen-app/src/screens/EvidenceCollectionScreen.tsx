import React from 'react';
import { StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { routes } from '../constants';
import { Card, EmptyState, Input, PrimaryButton, Screen, SectionHeader } from '../components';
import { nyayaSpacing } from '../theme/spacing';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'EvidenceCollection'>;

export function EvidenceCollectionScreen({ navigation }: Props) {
  return (
    <Screen>
      <SectionHeader title="Evidence collection" subtitle="Placeholder layout for photos, documents, and notes." />
      <Card>
        <Input label="Evidence note" placeholder="Describe evidence placeholder" helperText="This input is only structural for now." />
      </Card>
      <Card>
        <EmptyState title="No evidence added yet" description="Photos, files, and notes can appear here in the future." />
      </Card>
      <View style={styles.actions}>
        <PrimaryButton label="Review case" onPress={() => navigation.navigate(routes.reviewCase)} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  actions: {
    marginTop: nyayaSpacing.lg,
  },
});