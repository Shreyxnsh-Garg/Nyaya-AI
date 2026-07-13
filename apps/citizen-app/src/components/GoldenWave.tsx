import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

export function GoldenWave() {
  const waveTranslation = useSharedValue(-100);
  const waveOpacity = useSharedValue(0.3);

  useEffect(() => {
    waveTranslation.value = withRepeat(
      withSequence(
        withTiming(100, { duration: 18000, easing: Easing.inOut(Easing.ease) }),
        withTiming(-100, { duration: 20000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );

    waveOpacity.value = withRepeat(
      withSequence(
        withTiming(0.6, { duration: 12000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.3, { duration: 15000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, [waveTranslation, waveOpacity]);

  const waveStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: waveTranslation.value },
      { rotate: '-15deg' }
    ],
    opacity: waveOpacity.value,
  }));

  return (
    <View style={styles.container} pointerEvents="none">
      <Animated.View style={[styles.waveWrapper, waveStyle]}>
        <LinearGradient
          colors={['rgba(212, 175, 55, 0)', 'rgba(212, 175, 55, 0.12)', 'rgba(212, 175, 55, 0)']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  waveWrapper: {
    position: 'absolute',
    top: -200,
    bottom: -200,
    width: '150%',
    left: '-25%',
  },
});
