import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { accessibility } from '../constants';
import { nyayaColors } from '../theme/colors';
import { nyayaRadius } from '../theme/radius';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';

type InputProps = React.ComponentProps<typeof TextInput> & {
  label?: string;
  helperText?: string;
  errorText?: string;
};

export function Input({ label, helperText, errorText, style, ...props }: InputProps) {
  const stateText = errorText ?? helperText;

  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={nyayaColors.light.textSecondary}
        style={[styles.input, errorText ? styles.inputError : null, style]}
        {...props}
      />
      {stateText ? <Text style={[styles.helper, errorText ? styles.error : null]}>{stateText}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: nyayaSpacing.xs },
  label: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.sm,
    lineHeight: nyayaTypography.lineHeight.sm,
    fontWeight: nyayaTypography.weight.semibold,
  },
  input: {
    minHeight: accessibility.minTouchTarget,
    borderRadius: nyayaRadius.lg,
    borderWidth: 1,
    borderColor: nyayaColors.light.border,
    backgroundColor: nyayaColors.light.surface,
    paddingHorizontal: nyayaSpacing.md,
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.md,
    lineHeight: nyayaTypography.lineHeight.md,
  },
  inputError: {
    borderColor: nyayaColors.light.danger,
  },
  helper: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.xs,
    lineHeight: nyayaTypography.lineHeight.xs,
  },
  error: {
    color: nyayaColors.light.danger,
  },
});