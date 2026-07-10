import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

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

export function Input({ label, helperText, errorText, leftIcon, style, ...props }: InputProps) {
  const stateText = errorText ?? helperText;

  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={[styles.inputShell, errorText ? styles.inputError : null]}>
        {leftIcon ? (
          <Ionicons 
            name={leftIcon} 
            size={20} // Consistent icon sizing (20px)
            color={nyayaColors.light.primary} // Gold icon for high-end aesthetic
          />
        ) : null}
        <TextInput
          accessibilityLabel={label}
          placeholderTextColor="rgba(255,255,255,0.4)" // Soft placeholder text on dark backgrounds
          style={[styles.input, style]}
          keyboardAppearance="dark"
          {...props}
        />
      </View>
      {stateText ? <Text style={[styles.helper, errorText ? styles.error : null]}>{stateText}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: nyayaSpacing.xs },
  label: {
    color: nyayaColors.light.textOnDark, // White
    fontSize: nyayaTypography.size.sm,
    lineHeight: nyayaTypography.lineHeight.sm,
    fontWeight: nyayaTypography.weight.semibold,
    fontFamily: nyayaTypography.fontFamily.semibold,
  },
  inputShell: {
    minHeight: accessibility.minTouchTarget,
    borderRadius: nyayaRadius.md, // 16px - matches the cards and overall geometric system
    borderWidth: 1.5,
    borderColor: nyayaColors.light.border, // Subtle slate border (#2E3C66)
    backgroundColor: nyayaColors.light.surface, // Slate Blue container (#1C2541)
    paddingHorizontal: nyayaSpacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: nyayaSpacing.sm,
  },
  input: {
    flex: 1,
    minHeight: accessibility.minTouchTarget,
    color: nyayaColors.light.text, // White text
    fontSize: nyayaTypography.size.md,
    lineHeight: nyayaTypography.lineHeight.md,
    fontFamily: nyayaTypography.fontFamily.regular,
  },
  inputError: {
    borderColor: nyayaColors.light.danger, // Rose red border on error
  },
  helper: {
    color: nyayaColors.light.textOnDarkSecondary, // Off-white muted
    fontSize: nyayaTypography.size.xs,
    lineHeight: nyayaTypography.lineHeight.xs,
  },
  error: {
    color: nyayaColors.light.danger,
  },
});
