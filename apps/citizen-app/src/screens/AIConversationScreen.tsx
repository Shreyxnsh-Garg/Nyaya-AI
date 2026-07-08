import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { routes } from '../constants';
import { BottomSheetPlaceholder, Card, PrimaryButton, Screen, SectionHeader, StatusBadge, VoiceOrb } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'AIConversation'>;

export function AIConversationScreen({ navigation }: Props) {
  return (
    <Screen>
      <SectionHeader title="Conversation" subtitle="Placeholder conversation flow. No AI is implemented yet." />
      <Card>
        <StatusBadge label="Awaiting input" variant="info" />
        <VoiceOrb label="Conversation orb placeholder" />
        <Text style={styles.copy}>Later, this area can host guided prompts, voice entry, and timeline context.</Text>
      </Card>
      <BottomSheetPlaceholder title="Bottom sheet placeholder" description="This can later host microphone controls or quick actions." />
      <View style={styles.actions}>
        <PrimaryButton label="Continue to evidence" onPress={() => navigation.navigate(routes.evidenceCollection)} />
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