import { useRef } from 'react';
import { Animated } from 'react-native';

export function usePressScale() {
  const scale = useRef(new Animated.Value(1)).current;

  const pressIn = () => {
    Animated.spring(scale, {
      toValue: 0.98,
      useNativeDriver: false,
      speed: 25,
      bounciness: 4,
    }).start();
  };

  const pressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: false,
      speed: 25,
      bounciness: 4,
    }).start();
  };

  return { scale, pressIn, pressOut };
}