import React from 'react';
import { StyleSheet, Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { nyayaColors } from '../../theme/colors';
import { nyayaRadius } from '../../theme/radius';
import { accessibility } from '../../constants';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function BackButton() {
  const navigation = useNavigation();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  if (!navigation.canGoBack()) {
    return null;
  }

  return (
    <AnimatedPressable
      accessibilityRole="button"
      accessibilityLabel="Go back"
      hitSlop={accessibility.defaultHitSlop}
      onPress={() => navigation.goBack()}
      onPressIn={() => { scale.value = withSpring(0.9); }}
      onPressOut={() => { scale.value = withSpring(1); }}
      style={[styles.button, animatedStyle]}
    >
      <View style={styles.iconWrap}>
        <Ionicons name="arrow-back" size={24} color={nyayaColors.light.text} />
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: accessibility.minTouchTarget,
    minWidth: accessibility.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: nyayaRadius.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
