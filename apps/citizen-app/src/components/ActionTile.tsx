import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

import { accessibility } from '../constants';
import { nyayaColors } from '../theme/colors';
import { nyayaRadius } from '../theme/radius';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import { usePressScale } from '../hooks';

type ActionTileProps = {
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress?: () => void;
  disabled?: boolean;
};

export function ActionTile({ title, subtitle, icon, onPress, disabled }: ActionTileProps) {
  const { scale, pressIn, pressOut } = usePressScale();

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={title}
        onPress={disabled ? undefined : onPress}
        onPressIn={disabled ? undefined : pressIn}
        onPressOut={disabled ? undefined : pressOut}
        hitSlop={accessibility.defaultHitSlop}
        style={({ pressed }) => [styles.tile, pressed && styles.pressed, disabled && styles.disabledTile]}
      >
        <View style={styles.iconWrap}>
          <Ionicons name={icon} size={22} color={nyayaColors.light.primary} />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    minHeight: 144,
    borderRadius: nyayaRadius.md,
    backgroundColor: 'rgba(28, 37, 65, 0.7)', // Glassmorphism Slate Blue
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)', // Subtle gold border
    padding: nyayaSpacing.lg,
    justifyContent: 'space-between',
    boxShadow: '0px 12px 32px rgba(11, 19, 43, 0.4)', // Premium deep shadow
    elevation: 6,
  },
  pressed: {
    opacity: 0.9,
    borderColor: 'rgba(212, 175, 55, 0.5)',
    backgroundColor: 'rgba(28, 37, 65, 0.9)',
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: nyayaRadius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: nyayaColors.light.primarySoft, // Soft translucent gold highlight
  },
  textContainer: {
    gap: nyayaSpacing.xxs,
  },
  title: {
    color: nyayaColors.light.text, // White text
    fontSize: nyayaTypography.size.md,
    lineHeight: nyayaTypography.lineHeight.md,
    fontFamily: nyayaTypography.fontFamily.semibold,
    fontWeight: nyayaTypography.weight.semibold,
  },
  subtitle: {
    color: nyayaColors.light.textSecondary, // Off-white muted text
    fontSize: nyayaTypography.size.xs,
    lineHeight: nyayaTypography.lineHeight.sm,
    fontFamily: nyayaTypography.fontFamily.regular,
  },
  disabledTile: {
    opacity: 0.5,
  }
});
