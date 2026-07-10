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
  success: { bg: 'rgba(27, 127, 90, 0.10)', text: nyayaColors.light.success },
  warning: { bg: 'rgba(212, 175, 55, 0.14)', text: nyayaColors.light.warning },
  danger: { bg: 'rgba(180, 35, 24, 0.10)', text: nyayaColors.light.danger },
  info: { bg: 'rgba(29, 78, 216, 0.10)', text: nyayaColors.light.primary },
  neutral: { bg: nyayaColors.light.surfaceSoft, text: nyayaColors.light.textSecondary },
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
    paddingHorizontal: nyayaSpacing.md,
    paddingVertical: nyayaSpacing.xs,
    borderRadius: nyayaRadius.pill,
  },
  text: {
    fontSize: nyayaTypography.size.xs,
    lineHeight: nyayaTypography.lineHeight.xs,
    fontWeight: nyayaTypography.weight.semibold,
    fontFamily: nyayaTypography.fontFamily.semibold,
  },
});