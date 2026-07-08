import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { appInfo, routes } from '../constants';
import { PrimaryButton, Screen, StatusBadge } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export function SplashScreen({ navigation }: Props) {
  return (
    <Screen centered>
      <View style={styles.brandBlock}>
        <StatusBadge label="Citizen foundation" variant="info" />
        <Text style={styles.title}>{appInfo.name}</Text>
        <Text style={styles.subtitle}>{appInfo.tagline}</Text>
      </View>
      <View style={styles.actions}>
        <PrimaryButton label="Continue" onPress={() => navigation.navigate(routes.languageSelection)} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  brandBlock: {
    gap: nyayaSpacing.md,
    alignItems: 'center',
  },
  title: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.display,
    lineHeight: nyayaTypography.lineHeight.display,
    fontWeight: nyayaTypography.weight.bold,
    textAlign: 'center',
  },
  subtitle: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.md,
    lineHeight: nyayaTypography.lineHeight.md,
    textAlign: 'center',
  },
  actions: {
    marginTop: nyayaSpacing.xxl,
  },
});