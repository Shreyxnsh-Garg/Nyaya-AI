import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';

export function useFadeIn(duration = 260) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration,
        useNativeDriver: false,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration,
        useNativeDriver: false,
      }),
    ]).start();
  }, [duration, opacity, translateY]);

  return { opacity, translateY };
}