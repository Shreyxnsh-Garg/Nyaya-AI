import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { accessibility } from '../constants';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import { IconButton } from './buttons/IconButton';

type AppHeaderProps = {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBackPress?: () => void;
  rightAction?: React.ReactNode;
};

export function AppHeader({ title, subtitle, showBack = false, onBackPress, rightAction }: AppHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {showBack && onBackPress ? <IconButton icon="arrow-back" accessibilityLabel="Go back" onPress={onBackPress} /> : <View style={styles.spacer} />}
        <View style={styles.titleBlock}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
        <View style={styles.right}>{rightAction ?? <View style={styles.spacer} />}</View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: nyayaSpacing.sm,
    paddingHorizontal: nyayaSpacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: nyayaColors.light.border,
    backgroundColor: nyayaColors.light.surface,
  },
  row: {
    minHeight: accessibility.minTouchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: nyayaSpacing.sm,
  },
  titleBlock: { flex: 1 },
  title: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.lg,
    lineHeight: nyayaTypography.lineHeight.lg,
    fontWeight: nyayaTypography.weight.bold,
  },
  subtitle: {
    marginTop: 2,
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.xs,
    lineHeight: nyayaTypography.lineHeight.xs,
  },
  right: { minWidth: accessibility.minTouchTarget },
  spacer: { width: accessibility.minTouchTarget, height: accessibility.minTouchTarget },
});