import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { routes } from '../constants';
import { Card, PrimaryButton, Screen, SectionHeader } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

export function WelcomeScreen({ navigation }: Props) {
  return (
    <Screen>
      <SectionHeader title="Welcome" subtitle="This is a polished placeholder for the first-run experience." />
      <Card>
        <Text style={styles.copy}>
          The product can later introduce consent, language guidance, and onboarding without changing the structure of this screen.
        </Text>
      </Card>
      <View style={styles.actions}>
        <PrimaryButton label="Go to dashboard" onPress={() => navigation.navigate(routes.mainTabs)} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  copy: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.md,
    lineHeight: nyayaTypography.lineHeight.md,
  },
  actions: {
    marginTop: nyayaSpacing.lg,
  },
});