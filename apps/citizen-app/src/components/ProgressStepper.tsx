import React from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

import { nyayaColors } from '../theme/colors';
import { nyayaRadius } from '../theme/radius';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';

type ProgressStepperProps = {
  steps: string[];
  currentStep: number;
};

export function ProgressStepper({ steps, currentStep }: ProgressStepperProps) {
  return (
    <View style={styles.container} accessibilityRole="progressbar" accessibilityValue={{ now: currentStep + 1, min: 1, max: steps.length }}>
      {steps.map((step, index) => {
        const active = index <= currentStep;
        return (
          <View key={step} style={styles.stepBlock}>
            <View style={styles.stepRow}>
              <View style={[styles.circle, active && styles.circleActive]}>
                <Text style={[styles.circleLabel, active && styles.circleLabelActive]}>{index + 1}</Text>
              </View>
              {index < steps.length - 1 ? <Connector active={index < currentStep} /> : null}
            </View>
            <Text style={[styles.label, active && styles.labelActive]}>{step}</Text>
          </View>
        );
      })}
    </View>
  );
}

function Connector({ active }: { active: boolean }) {
  const width = React.useRef(new Animated.Value(active ? 1 : 0)).current;

  React.useEffect(() => {
    Animated.timing(width, {
      toValue: active ? 1 : 0,
      duration: 240,
      useNativeDriver: false,
    }).start();
  }, [active, width]);

  return <Animated.View style={[styles.connector, { flexGrow: width }]} />;
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: nyayaSpacing.sm,
  },
  stepBlock: {
    flex: 1,
    gap: nyayaSpacing.xs,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circle: {
    width: 32,
    height: 32,
    borderRadius: nyayaRadius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: nyayaColors.light.surfaceSoft,
    borderWidth: 1,
    borderColor: nyayaColors.light.border,
  },
  circleActive: {
    backgroundColor: nyayaColors.light.primary,
    borderColor: nyayaColors.light.primary,
  },
  circleLabel: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.xs,
    fontWeight: nyayaTypography.weight.bold,
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  circleLabelActive: {
    color: '#FFFFFF',
  },
  connector: {
    height: 2,
    marginHorizontal: nyayaSpacing.xs,
    borderRadius: nyayaRadius.pill,
    backgroundColor: nyayaColors.light.border,
  },
  label: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    lineHeight: nyayaTypography.lineHeight.sm,
    fontFamily: nyayaTypography.fontFamily.medium,
  },
  labelActive: {
    color: nyayaColors.light.text,
    fontWeight: nyayaTypography.weight.semibold,
  },
});