import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { nyayaColors } from '../theme/colors';
import { nyayaRadius } from '../theme/radius';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import { PrimaryButton } from './buttons/PrimaryButton';

type ErrorStateProps = {
  title: string;
  description?: string;
  actionLabel?: string;
  onActionPress?: () => void;
};

export function ErrorState({ title, description, actionLabel, onActionPress }: ErrorStateProps) {
  return (
    <View style={styles.container} accessibilityRole="alert">
      <View style={styles.iconCircle}>
        <Ionicons name="warning-outline" size={28} color={nyayaColors.light.danger} />
      </View>
      <Text style={styles.title}>{title}</Text>
      {description ? <Text style={styles.description}>{description}</Text> : null}
      {actionLabel && onActionPress ? <PrimaryButton label={actionLabel} onPress={onActionPress} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: nyayaSpacing.md,
    padding: nyayaSpacing.xl,
  },
  iconCircle: {
    width: 68,
    height: 68,
    borderRadius: nyayaRadius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FDECEC',
  },
  title: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.lg,
    lineHeight: nyayaTypography.lineHeight.lg,
    fontWeight: nyayaTypography.weight.bold,
    textAlign: 'center',
  },
  description: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    lineHeight: nyayaTypography.lineHeight.sm,
    textAlign: 'center',
  },
});