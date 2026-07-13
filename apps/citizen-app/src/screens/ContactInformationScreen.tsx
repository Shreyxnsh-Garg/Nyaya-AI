import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, ScrollView, Platform, KeyboardAvoidingView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';

import { routes } from '../constants';
import { Screen, SectionHeader, PrimaryButton, SecondaryButton, BrandMark } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import { nyayaRadius } from '../theme/radius';
import { useAppState } from '../state/AppStateContext';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'ContactInformation'>;

export function ContactInformationScreen({ navigation }: Props) {
  const { state, updateProfile } = useAppState();
  
  const [name, setName] = useState(state.profile?.name || '');
  const [phone, setPhone] = useState(state.profile?.phone || '');
  const [email, setEmail] = useState(state.profile?.email || '');

  const handleSubmit = () => {
    // Save contact info to profile
    updateProfile({ name, phone, email });
    
    // Navigate to Review Case
    navigation.navigate(routes.reviewCase as never);
  };

  const isFormValid = name.trim().length > 0 && phone.trim().length >= 10;

  return (
    <Screen centered>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{flexGrow: 1}}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.layout}>
        <Animated.View entering={FadeInDown.duration(800)} style={styles.introColumn}>
          <BrandMark size={64} />
          <SectionHeader
            eyebrow="Almost Done"
            title="Contact Information"
            subtitle="We need your contact details so the assigned Legal Aid Officer can reach you regarding your complaint."
          />
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(800).delay(200)} style={styles.formContainer}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Rahul Sharma"
              placeholderTextColor={nyayaColors.light.textSecondary}
              value={name}
              onChangeText={setName}
              /* @ts-ignore */
              style={[styles.input, Platform.OS === 'web' && { outlineStyle: 'none' }]}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Phone Number *</Text>
            <TextInput
              style={styles.input}
              placeholder="10-digit mobile number"
              placeholderTextColor={nyayaColors.light.textSecondary}
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
              maxLength={10}
              /* @ts-ignore */
              style={[styles.input, Platform.OS === 'web' && { outlineStyle: 'none' }]}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email Address (Optional)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. rahul@example.com"
              placeholderTextColor={nyayaColors.light.textSecondary}
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              /* @ts-ignore */
              style={[styles.input, Platform.OS === 'web' && { outlineStyle: 'none' }]}
            />
          </View>
        </Animated.View>

        <Animated.View entering={FadeIn.duration(800).delay(400)} style={styles.actions}>
          <View style={styles.buttonRow}>
            <View style={styles.secondaryBtn}>
              <SecondaryButton label="Back" onPress={() => navigation.goBack()} />
            </View>
            <View style={styles.primaryBtn}>
              <PrimaryButton
                label="Continue to Review"
                icon="arrow-forward"
                disabled={!isFormValid}
                onPress={handleSubmit}
              />
            </View>
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  layout: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    paddingVertical: nyayaSpacing.xxl,
    gap: nyayaSpacing.xxl,
  },
  introColumn: {
    alignItems: 'center',
    gap: nyayaSpacing.lg,
  },
  formContainer: {
    width: '100%',
    backgroundColor: nyayaColors.light.surface,
    padding: nyayaSpacing.xl,
    borderRadius: nyayaRadius.lg,
    borderWidth: 1,
    borderColor: nyayaColors.light.border,
    gap: nyayaSpacing.lg,
  },
  inputGroup: {
    gap: nyayaSpacing.xs,
  },
  label: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.sm,
    fontFamily: nyayaTypography.fontFamily.medium,
  },
  input: {
    backgroundColor: nyayaColors.light.background,
    borderWidth: 1,
    borderColor: nyayaColors.light.border,
    borderRadius: nyayaRadius.md,
    paddingHorizontal: nyayaSpacing.md,
    paddingVertical: nyayaSpacing.md,
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.md,
    fontFamily: nyayaTypography.fontFamily.regular,
  },
  actions: {
    width: '100%',
    gap: nyayaSpacing.lg,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: nyayaSpacing.md,
    width: '100%',
  },
  secondaryBtn: {
    flex: 1,
  },
  primaryBtn: {
    flex: 2,
  },
});
