import React from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { accessibility } from '../../constants';
import { nyayaColors } from '../../theme/colors';
import { nyayaRadius } from '../../theme/radius';
import { nyayaSpacing } from '../../theme/spacing';
import { nyayaTypography } from '../../theme/typography';
import { usePressScale } from '../../hooks';

type ActionButtonProps = {
  label: string;
  onPress?: (() => void) | undefined;
  variant: 'primary' | 'secondary' | 'text';
  icon?: keyof typeof Ionicons.glyphMap;
  accessibilityLabel?: string;
  disabled?: boolean;
};

export function ActionButton({
  label,
  onPress,
  variant,
  icon,
  accessibilityLabel,
  disabled = false,
}: ActionButtonProps) {
  const { scale, pressIn, pressOut } = usePressScale();

  const isPrimary = variant === 'primary';
  const isSecondary = variant === 'secondary';

  const backgroundColor = isPrimary
    ? nyayaColors.light.primary
    : isSecondary
      ? nyayaColors.light.surface
      : 'transparent';

  const color = isPrimary ? '#FFFFFF' : nyayaColors.light.primary;

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityState={{ disabled }}
        hitSlop={accessibility.defaultHitSlop}
        onPress={onPress}
        onPressIn={pressIn}
        onPressOut={pressOut}
        disabled={disabled}
        style={({ pressed }) => [
          styles.base,
          {
            backgroundColor,
            borderColor: nyayaColors.light.border,
            opacity: disabled ? 0.5 : pressed ? 0.92 : 1,
          },
          isPrimary && styles.primary,
          isSecondary && styles.secondary,
          variant === 'text' && styles.text,
        ]}
      >
        <View style={styles.content}>
          {icon ? <Ionicons name={icon} size={20} color={color} /> : null}
          <Text style={[styles.label, { color }]}>{label}</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: accessibility.minTouchTarget,
    borderRadius: nyayaRadius.pill,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    paddingHorizontal: nyayaSpacing.lg,
  },
  primary: {
    borderColor: nyayaColors.light.primary,
  },
  secondary: {
    borderColor: nyayaColors.light.border,
  },
  text: {
    borderColor: 'transparent',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: nyayaSpacing.xs,
  },
  label: {
    fontSize: nyayaTypography.size.md,
    lineHeight: nyayaTypography.lineHeight.md,
    fontWeight: nyayaTypography.weight.semibold,
  },
});