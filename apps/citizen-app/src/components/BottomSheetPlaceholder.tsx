import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { nyayaColors } from '../theme/colors';
import { nyayaRadius } from '../theme/radius';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import { Card } from './Card';

type BottomSheetPlaceholderProps = {
  title: string;
  description?: string;
};

export function BottomSheetPlaceholder({ title, description }: BottomSheetPlaceholderProps) {
  return (
    <Card>
      <View style={styles.handle} />
      <Text style={styles.title}>{title}</Text>
      {description ? <Text style={styles.description}>{description}</Text> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  handle: {
    alignSelf: 'center',
    width: 48,
    height: 5,
    borderRadius: nyayaRadius.pill,
    backgroundColor: nyayaColors.light.border,
    marginBottom: nyayaSpacing.md,
  },
  title: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.lg,
    lineHeight: nyayaTypography.lineHeight.lg,
    fontWeight: nyayaTypography.weight.bold,
  },
  description: {
    marginTop: nyayaSpacing.xs,
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    lineHeight: nyayaTypography.lineHeight.sm,
  },
});