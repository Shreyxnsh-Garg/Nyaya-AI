import React from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { accessibility } from '../../constants';
import { nyayaColors } from '../../theme/colors';
import { nyayaRadius } from '../../theme/radius';
import { usePressScale } from '../../hooks';

type IconButtonProps = {
  icon: keyof typeof Ionicons.glyphMap;
  accessibilityLabel: string;
  onPress?: () => void;
};

export function IconButton({ icon, accessibilityLabel, onPress }: IconButtonProps) {
  const { scale, pressIn, pressOut } = usePressScale();

  return (
    <AnimatedPressable scale={scale}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        hitSlop={accessibility.defaultHitSlop}
        onPress={onPress}
        onPressIn={pressIn}
        onPressOut={pressOut}
        style={styles.button}
      >
        <View style={styles.iconWrap}>
          <Ionicons name={icon} size={20} color={nyayaColors.light.text} />
        </View>
      </Pressable>
    </AnimatedPressable>
  );
}

function AnimatedPressable({ scale, children }: React.PropsWithChildren<{ scale: Animated.AnimatedInterpolation<number> }>) {
  return <View style={{ transform: [{ scale }] }}>{children}</View>;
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
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});