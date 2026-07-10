import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import { TextButton } from './buttons/TextButton';

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onActionPress?: () => void;
};

export function SectionHeader({ eyebrow, title, subtitle, actionLabel, onActionPress }: SectionHeaderProps) {
  return (
    <View style={styles.row}>
      <View style={styles.textBlock}>
        {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {actionLabel && onActionPress ? <TextButton label={actionLabel} onPress={onActionPress} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: nyayaSpacing.md,
  },
  textBlock: { flex: 1 },
  eyebrow: {
    marginBottom: nyayaSpacing.xs,
    color: nyayaColors.light.accent,
    fontSize: nyayaTypography.size.xs,
    lineHeight: nyayaTypography.lineHeight.xs,
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    fontWeight: nyayaTypography.weight.bold,
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  title: {
    fontSize: nyayaTypography.size.xxl,
    lineHeight: nyayaTypography.lineHeight.xxl,
    fontWeight: nyayaTypography.weight.bold,
    color: nyayaColors.light.text,
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  subtitle: {
    marginTop: nyayaSpacing.xs,
    fontSize: nyayaTypography.size.md,
    lineHeight: nyayaTypography.lineHeight.md,
    color: nyayaColors.light.textSecondary,
    fontFamily: nyayaTypography.fontFamily.regular,
  },
});