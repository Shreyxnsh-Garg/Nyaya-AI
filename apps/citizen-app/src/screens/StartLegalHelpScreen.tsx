import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { routes } from '../constants';
import { Card, PrimaryButton, Screen, SectionHeader, VoiceOrb } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'StartLegalHelp'>;

export function StartLegalHelpScreen({ navigation }: Props) {
  return (
    <Screen>
      <SectionHeader title="Start legal help" subtitle="A placeholder launcher for the future guided intake experience." />
      <Card>
        <VoiceOrb label="Voice intake placeholder" />
        <Text style={styles.copy}>The future experience can capture speech, ask follow-ups, and guide users without changing this screen structure.</Text>
      </Card>
      <View style={styles.actions}>
        <PrimaryButton label="Continue" onPress={() => navigation.navigate(routes.aiConversation)} />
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
    textAlign: 'center',
  },
  actions: {
    marginTop: nyayaSpacing.lg,
  },
});