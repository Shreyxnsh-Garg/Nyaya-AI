import React from 'react';
import { Pressable, StyleSheet, Text, View, StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp } from 'react-native-reanimated';

import { accessibility } from '../constants';
import { nyayaColors } from '../theme/colors';
import { nyayaRadius } from '../theme/radius';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import { usePressScale } from '../hooks';

export type SelectableCardProps = {
  title?: string;
  description?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  selected?: boolean;
  onPress?: () => void;
  badge?: string;
  footer?: string;
  delay?: number;
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
};

export function SelectableCard({ title, description, icon, selected = false, onPress, badge, footer, delay = 0, style, children }: SelectableCardProps) {
  const { animatedStyle, pressIn, pressOut } = usePressScale();

  return (
    <Animated.View entering={FadeInUp.duration(600).delay(delay)} style={[animatedStyle, { height: '100%' }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ selected }}
        accessibilityLabel={title}
        onPress={onPress}
        onPressIn={pressIn}
        onPressOut={pressOut}
        hitSlop={accessibility.defaultHitSlop}
        style={({ pressed, hovered }: any) => [
          styles.card,
          selected && styles.selected,
          pressed && styles.pressed,
          // @ts-ignore - hover is supported in react-native-web
          hovered && !selected && styles.hovered,
        ]}
      >
        <View style={styles.header}>
          <View style={[styles.iconWrap, selected && styles.iconWrapSelected]}>
            <Ionicons name={icon} size={22} color={selected ? '#0B132B' : nyayaColors.light.primary} />
          </View>
          {badge ? <View style={styles.badge}><Text style={styles.badgeText}>{badge}</Text></View> : null}
        </View>
        <View style={styles.body}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>
        {footer ? <Text style={styles.footer}>{footer}</Text> : null}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 180,
    height: '100%',
    borderRadius: nyayaRadius.md, // 16px - premium rounded corners
    borderWidth: 1.5,
    borderColor: nyayaColors.light.border, // Subtle slate border (#2E3C66)
    backgroundColor: 'rgba(28, 37, 65, 0.7)', // Glassmorphism Slate Blue
    padding: nyayaSpacing.lg,
    justifyContent: 'space-between',
    boxShadow: '0px 6px 16px rgba(11, 19, 43, 0.25)', // Soft navy shadow
    elevation: 4,
  },
  selected: {
    borderColor: nyayaColors.light.primary, // Gorgeous Gold border when selected
    backgroundColor: nyayaColors.light.backgroundSoft, // Slightly lighter or highlighted container
    boxShadow: '0px 12px 40px rgba(212, 175, 55, 0.35)', // Glowing gold subtle shadow
    elevation: 8,
  },
  pressed: {
    opacity: 0.9,
    backgroundColor: 'rgba(28, 37, 65, 0.9)',
  },
  hovered: {
    borderColor: 'rgba(212, 175, 55, 0.4)',
    boxShadow: '0px 12px 24px rgba(11, 19, 43, 0.4)',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: nyayaSpacing.sm,
  },
  body: {
    gap: nyayaSpacing.xxs,
    marginVertical: nyayaSpacing.sm,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: nyayaRadius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: nyayaColors.light.primarySoft,
  },
  iconWrapSelected: {
    backgroundColor: nyayaColors.light.primary, // Fill gold icon container when selected
  },
  badge: {
    paddingHorizontal: nyayaSpacing.sm,
    paddingVertical: 4,
    borderRadius: nyayaRadius.pill,
    backgroundColor: nyayaColors.light.accentSoft,
  },
  badgeText: {
    color: nyayaColors.light.accent,
    fontSize: nyayaTypography.size.xs,
    fontFamily: nyayaTypography.fontFamily.semibold,
    fontWeight: nyayaTypography.weight.semibold,
  },
  title: {
    color: nyayaColors.light.text, // White text
    fontSize: nyayaTypography.size.lg,
    lineHeight: nyayaTypography.lineHeight.lg,
    fontFamily: nyayaTypography.fontFamily.bold,
    fontWeight: nyayaTypography.weight.bold,
  },
  description: {
    color: nyayaColors.light.textSecondary, // Off-white muted text
    fontSize: nyayaTypography.size.sm,
    lineHeight: nyayaTypography.lineHeight.md,
    fontFamily: nyayaTypography.fontFamily.regular,
  },
  footer: {
    color: nyayaColors.light.primary, // Gold footer text
    fontSize: nyayaTypography.size.sm,
    lineHeight: nyayaTypography.lineHeight.sm,
    fontFamily: nyayaTypography.fontFamily.semibold,
    fontWeight: nyayaTypography.weight.semibold,
  },
});
