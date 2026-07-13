import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View, ActivityIndicator, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming, Easing } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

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
  loading?: boolean;
};

export function ActionButton({
  label,
  onPress,
  variant,
  icon,
  accessibilityLabel,
  disabled = false,
  loading = false,
}: ActionButtonProps) {
  const { animatedStyle, pressIn, pressOut } = usePressScale();
  const [isHovered, setIsHovered] = useState(false);
  const hoverScale = useSharedValue(1);

  const isPrimary = variant === 'primary';
  const isSecondary = variant === 'secondary';

  const color = isPrimary 
    ? '#0B132B' // Deep Navy text on Gold background
    : nyayaColors.light.primary;

  const handleHoverIn = () => {
    setIsHovered(true);
    if (!disabled && !loading) {
      hoverScale.value = withTiming(1.02, { duration: 150, easing: Easing.out(Easing.ease) });
    }
  };

  const handleHoverOut = () => {
    setIsHovered(false);
    hoverScale.value = withTiming(1, { duration: 150, easing: Easing.out(Easing.ease) });
  };

  const hoverStyle = useAnimatedStyle(() => ({
    transform: [{ scale: hoverScale.value }]
  }));

  const _disabled = disabled || loading;

  return (
    <Animated.View style={[animatedStyle, hoverStyle]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityState={{ disabled: _disabled }}
        hitSlop={accessibility.defaultHitSlop}
        onPress={onPress}
        onPressIn={pressIn}
        onPressOut={pressOut}
        // @ts-ignore - Web only prop
        onHoverIn={Platform.OS === 'web' ? handleHoverIn : undefined}
        // @ts-ignore - Web only prop
        onHoverOut={Platform.OS === 'web' ? handleHoverOut : undefined}
        disabled={_disabled}
        android_ripple={{ color: isPrimary ? 'rgba(255,255,255,0.3)' : nyayaColors.light.primarySoft, borderless: false }}
        style={({ pressed }) => [
          styles.base,
          isPrimary && styles.primary,
          isSecondary && styles.secondary,
          variant === 'text' && styles.text,
          {
            opacity: _disabled ? 0.5 : pressed ? 0.9 : 1,
            borderColor: isSecondary ? nyayaColors.light.primary : 'transparent',
            boxShadow: (isPrimary && isHovered && !_disabled) 
              ? '0px 8px 24px rgba(212, 175, 55, 0.4)' 
              : isPrimary 
                ? '0px 4px 12px rgba(212, 175, 55, 0.2)' 
                : 'none',
          },
        ]}
      >
        {isPrimary && (
          <LinearGradient
            colors={['#D4AF37', '#C29E2E']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[StyleSheet.absoluteFill, { borderRadius: nyayaRadius.pill }]}
          />
        )}
        <View style={styles.content}>
          {loading ? (
            <ActivityIndicator color={color} size="small" />
          ) : (
            <>
              {icon ? <Ionicons name={icon} size={18} color={color} /> : null}
              <Text style={[styles.label, { color }]}>{label}</Text>
            </>
          )}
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
    borderWidth: 1.5,
    paddingHorizontal: nyayaSpacing.xl,
    paddingVertical: nyayaSpacing.sm + 2,
    position: 'relative',
  },
  primary: {
    borderWidth: 0,
  },
  secondary: {
    backgroundColor: 'transparent',
  },
  text: {
    backgroundColor: 'transparent',
    borderWidth: 0,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: nyayaSpacing.xs,
    zIndex: 2, // above gradient
  },
  label: {
    fontSize: nyayaTypography.size.md,
    lineHeight: nyayaTypography.lineHeight.md,
    fontFamily: nyayaTypography.fontFamily.semibold,
    letterSpacing: 0.3,
  },
});
