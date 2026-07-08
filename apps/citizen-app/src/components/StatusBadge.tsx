import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { nyayaColors } from '../theme/colors';
import { nyayaRadius } from '../theme/radius';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';

type StatusBadgeProps = {
  label: string;
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'neutral';
};

const palette = {
  success: { bg: '#E8F7F0', text: nyayaColors.light.success },
  warning: { bg: '#FFF4D9', text: nyayaColors.light.warning },
  danger: { bg: '#FDECEC', text: nyayaColors.light.danger },
  info: { bg: '#EAF2FF', text: nyayaColors.light.info },
  neutral: { bg: nyayaColors.light.surfaceAlt, text: nyayaColors.light.textSecondary },
} as const;

export function StatusBadge({ label, variant = 'neutral' }: StatusBadgeProps) {
  const colors = palette[variant];

  return (
    <View style={[styles.badge, { backgroundColor: colors.bg }]}>
      <Text style={[styles.text, { color: colors.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: nyayaSpacing.sm,
    paddingVertical: nyayaSpacing.xxs,
    borderRadius: nyayaRadius.pill,
  },
  text: {
    fontSize: nyayaTypography.size.xs,
    lineHeight: nyayaTypography.lineHeight.xs,
    fontWeight: nyayaTypography.weight.semibold,
  },
});