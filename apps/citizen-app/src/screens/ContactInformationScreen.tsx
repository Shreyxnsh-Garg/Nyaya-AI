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
    backgroundColor: 'rgba(28, 37, 65, 0.8)', // Glassmorphism Slate Blue
    padding: nyayaSpacing.xxl,
    borderRadius: nyayaRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)', // Subtle gold border
    gap: nyayaSpacing.lg,
    boxShadow: '0px 12px 32px rgba(11, 19, 43, 0.5)', // Premium deep shadow
    elevation: 8,
  },
  inputGroup: {
    gap: nyayaSpacing.sm,
  },
  label: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.md,
    fontFamily: nyayaTypography.fontFamily.semibold,
  },
  input: {
    backgroundColor: 'rgba(11, 19, 43, 0.6)', // Deep navy inset background
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: nyayaRadius.md,
    paddingHorizontal: nyayaSpacing.lg,
    paddingVertical: nyayaSpacing.md,
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.lg,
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
