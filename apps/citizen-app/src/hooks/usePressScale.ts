import { useSharedValue, withSpring, useAnimatedStyle } from 'react-native-reanimated';

export function usePressScale() {
  const scale = useSharedValue(1);

  const pressIn = () => {
    scale.value = withSpring(0.97, {
      damping: 20,
      stiffness: 300,
    });
  };

  const pressOut = () => {
    scale.value = withSpring(1, {
      damping: 20,
      stiffness: 300,
    });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return { scale, pressIn, pressOut, animatedStyle };
}