import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, useSharedValue, withTiming, Easing } from 'react-native-reanimated';

import { accessibility } from '../constants';
import { nyayaColors } from '../theme/colors';
import { nyayaRadius } from '../theme/radius';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';

type InputProps = React.ComponentProps<typeof TextInput> & {
  label?: string;
  helperText?: string;
  errorText?: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
};

export function Input({ label, helperText, errorText, leftIcon, style, onFocus, onBlur, ...props }: InputProps) {
  const stateText = errorText ?? helperText;
  const [isFocused, setIsFocused] = useState(false);
  
  const focusAnim = useSharedValue(0);

  const handleFocus = (e: any) => {
    setIsFocused(true);
    focusAnim.value = withTiming(1, { duration: 250, easing: Easing.out(Easing.ease) });
    if (onFocus) onFocus(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    focusAnim.value = withTiming(0, { duration: 250, easing: Easing.out(Easing.ease) });
    if (onBlur) onBlur(e);
  };

  const animatedBorderStyle = useAnimatedStyle(() => {
    return {
      borderColor: errorText 
        ? nyayaColors.light.danger 
        : isFocused 
          ? nyayaColors.light.primary 
          : nyayaColors.light.border,
      boxShadow: (isFocused && !errorText) 
        ? '0px 0px 12px rgba(212, 175, 55, 0.2)' 
        : 'none',
      backgroundColor: isFocused 
        ? nyayaColors.light.surfaceTint 
        : 'rgba(28, 37, 65, 0.6)', // Glass surface
    };
  });

  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      
      <Animated.View style={[styles.inputShell, animatedBorderStyle]}>
        {leftIcon ? (
          <Ionicons 
            name={leftIcon} 
            size={20}
            color={isFocused ? nyayaColors.light.primary : nyayaColors.light.textSecondary}
          />
        ) : null}
        
        <TextInput
          accessibilityLabel={label}
          placeholderTextColor="rgba(255,255,255,0.4)"
          style={[
            styles.input, 
            style, 
            Platform.OS === 'web' && { outlineStyle: 'none' } as any
          ]}
          keyboardAppearance="dark"
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />
      </Animated.View>
      
      {stateText ? <Text style={[styles.helper, errorText ? styles.error : null]}>{stateText}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: nyayaSpacing.xs },
  label: {
    color: nyayaColors.light.textOnDark,
    fontSize: nyayaTypography.size.sm,
    lineHeight: nyayaTypography.lineHeight.sm,
    fontWeight: nyayaTypography.weight.semibold,
    fontFamily: nyayaTypography.fontFamily.semibold,
  },
  inputShell: {
    minHeight: accessibility.minTouchTarget,
    borderRadius: nyayaRadius.md,
    borderWidth: 1.5,
    paddingHorizontal: nyayaSpacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: nyayaSpacing.sm,
  },
  input: {
    flex: 1,
    minHeight: accessibility.minTouchTarget,
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.md,
    lineHeight: nyayaTypography.lineHeight.md,
    fontFamily: nyayaTypography.fontFamily.regular,
  },
  helper: {
    color: nyayaColors.light.textOnDarkSecondary,
    fontSize: nyayaTypography.size.xs,
    lineHeight: nyayaTypography.lineHeight.xs,
  },
  error: {
    color: nyayaColors.light.danger,
  },
});
