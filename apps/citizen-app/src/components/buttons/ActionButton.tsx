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

  // Premium interactive states matching the dark navy/gold palette
  const backgroundColor = isPrimary
    ? nyayaColors.light.primary // Gold (#D4AF37)
    : 'transparent'; // Secondary buttons are elegant outlines

  const color = isPrimary 
    ? '#0B132B' // Deep Navy text on Gold background for maximum readability & high-end contrast
    : nyayaColors.light.primary; // Gold text for secondary/outline buttons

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
            borderColor: isPrimary 
              ? nyayaColors.light.primary 
              : isSecondary 
                ? nyayaColors.light.primary // Elegant Gold outline
                : 'transparent',
            opacity: disabled ? 0.4 : pressed ? 0.85 : 1,
          },
          isPrimary && styles.primary,
          isSecondary && styles.secondary,
          variant === 'text' && styles.text,
        ]}
      >
        <View style={styles.content}>
          {icon ? <Ionicons name={icon} size={18} color={color} /> : null}
          <Text style={[styles.label, { color }]}>{label}</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: accessibility.minTouchTarget,
    borderRadius: nyayaRadius.pill, // Beautiful modern pill shape
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    paddingHorizontal: nyayaSpacing.xl,
    paddingVertical: nyayaSpacing.sm + 2, // 14px padding vertical for premium feel
  },
  primary: {
    boxShadow: '0px 4px 12px rgba(212, 175, 55, 0.2)', // Soft gold glow for primary actions
    elevation: 4,
  },
  secondary: {
    // Beautiful subtle transition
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
    fontFamily: nyayaTypography.fontFamily.semibold,
    letterSpacing: 0.3,
  },
});
