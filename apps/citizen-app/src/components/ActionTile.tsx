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
    borderRadius: nyayaRadius.md, // 16px - premium rounded corners
    backgroundColor: nyayaColors.light.surface, // Slate Blue container (#1C2541)
    borderWidth: 1.5,
    borderColor: nyayaColors.light.border, // Subtle slate border (#2E3C66)
    padding: nyayaSpacing.lg,
    justifyContent: 'space-between',
    boxShadow: '0px 6px 16px rgba(11, 19, 43, 0.25)', // Soft navy shadow
    elevation: 4,
  },
  pressed: {
    opacity: 0.88,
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
