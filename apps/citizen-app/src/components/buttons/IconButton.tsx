import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { SharedValue } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

import { accessibility } from '../../constants';
import { nyayaColors } from '../../theme/colors';
import { nyayaRadius } from '../../theme/radius';
import { usePressScale } from '../../hooks';

type IconButtonProps = {
  icon: keyof typeof Ionicons.glyphMap;
  accessibilityLabel: string;
  onPress?: () => void;
  disabled?: boolean;
};

export function IconButton({ icon, accessibilityLabel, onPress, disabled }: IconButtonProps) {
  const { scale, pressIn, pressOut } = usePressScale();

  return (
    <AnimatedPressable scale={scale}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        hitSlop={accessibility.defaultHitSlop}
        onPress={disabled ? undefined : onPress}
        onPressIn={disabled ? undefined : pressIn}
        onPressOut={disabled ? undefined : pressOut}
        android_ripple={{ color: nyayaColors.light.border, borderless: true, radius: 24 }}
        style={({ pressed, hovered }: any) => [
          styles.button,
          disabled && styles.disabledButton,
          pressed && { opacity: 0.8 },
          // @ts-ignore
          hovered && !disabled && { borderColor: nyayaColors.light.primary, boxShadow: '0px 4px 12px rgba(212, 175, 55, 0.15)' }
        ]}
        disabled={disabled}
      >
        <View style={styles.iconWrap}>
          <Ionicons name={icon} size={20} color={disabled ? nyayaColors.light.textSecondary : nyayaColors.light.text} />
        </View>
      </Pressable>
    </AnimatedPressable>
  );
}

function AnimatedPressable({ scale, children }: React.PropsWithChildren<{ scale: SharedValue<number> }>) {
  return <Animated.View style={{ transform: [{ scale }] }}>{children}</Animated.View>;
}

const styles = StyleSheet.create({
  button: {
    minHeight: accessibility.minTouchTarget,
    minWidth: accessibility.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: nyayaRadius.pill,
    backgroundColor: nyayaColors.light.surface,
    borderWidth: 1,
    borderColor: nyayaColors.light.border,
  },
  disabledButton: {
    backgroundColor: nyayaColors.light.surfaceSoft,
    borderColor: nyayaColors.light.border,
    opacity: 0.6,
  },
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});