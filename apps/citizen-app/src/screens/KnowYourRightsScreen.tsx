import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { routes } from '../constants';
import { Screen, Card, PrimaryButton, SecondaryButton } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import { nyayaRadius } from '../theme/radius';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'KnowYourRights'>;

export function KnowYourRightsScreen({ navigation }: Props) {
  
  const rights = [
    { id: '1', text: 'You have the right to file an FIR.', icon: 'document-text-outline' as const },
    { id: '2', text: 'Police cannot refuse registration of a cognizable offence.', icon: 'shield-checkmark-outline' as const },
    { id: '3', text: 'You may receive a free copy of your complaint.', icon: 'copy-outline' as const },
    { id: '4', text: 'You may approach senior officers if action is delayed.', icon: 'arrow-up-circle-outline' as const },
    { id: '5', text: 'You can preserve and submit digital evidence.', icon: 'laptop-outline' as const },
  ];

  const recommendedActions = [
    'Preserve all evidence',
    'Save screenshots and messages',
    'Keep witness information',
    'Avoid deleting call logs',
    'Visit nearest police station if required'
  ];

  const emergencyContacts = [
    { name: 'Police', number: '112', icon: 'shield-outline' as const },
    { name: 'Women Helpline', number: '181', icon: 'woman-outline' as const },
    { name: 'Cyber Crime', number: '1930', icon: 'laptop-outline' as const },
    { name: 'Emergency', number: '112', icon: 'alert-circle-outline' as const },
  ];

  const legalResources = [
    { title: 'District Legal Services Authority', desc: 'Local legal assistance and mediation.' },
    { title: 'Legal Aid Clinics', desc: 'Free legal services for eligible citizens.' },
    { title: 'Common Service Centres', desc: 'Access e-Governance and legal services.' },
    { title: 'NGOs', desc: 'Organizations dedicated to citizen rights.' },
  ];

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <Animated.View entering={FadeInDown.duration(600)} style={styles.header}>
          <Text style={styles.title}>Know Your Rights</Text>
          <Text style={styles.subtitle}>Understand your legal rights and recommended next steps before submitting your complaint.</Text>
        </Animated.View>

        {/* Your Rights Card */}
        <Animated.View entering={FadeInUp.duration(600).delay(100)}>
          <Card style={styles.goldBorderCard}>
            <Text style={styles.sectionTitle}>Your Rights</Text>
            <View style={styles.rightsList}>
              {rights.map((right) => (
                <View key={right.id} style={styles.rightRow}>
                  <View style={styles.iconBox}>
                    <Ionicons name={right.icon} size={20} color={nyayaColors.light.accent} />
                  </View>
                  <Text style={styles.rightText}>• {right.text}</Text>
                </View>
              ))}
            </View>
          </Card>
        </Animated.View>

        {/* Recommended Actions */}
        <Animated.View entering={FadeInUp.duration(600).delay(200)}>
          <Card>
            <Text style={styles.sectionTitle}>Recommended Actions</Text>
            <View style={styles.actionsList}>
              {recommendedActions.map((action, index) => (
                <View key={index} style={styles.actionRow}>
                  <Ionicons name="checkmark-circle" size={20} color={nyayaColors.light.success} />
                  <Text style={styles.actionText}>{action}</Text>
                </View>
              ))}
            </View>
          </Card>
        </Animated.View>

        {/* Emergency Contacts */}
        <Animated.View entering={FadeInUp.duration(600).delay(300)}>
          <Card>
            <Text style={styles.sectionTitle}>Emergency Numbers</Text>
            <View style={styles.contactsGrid}>
              {emergencyContacts.map((contact, index) => (
                <View key={index} style={styles.contactRow}>
                  <View style={styles.contactLeft}>
                    <Ionicons name={contact.icon} size={24} color={nyayaColors.light.textSecondary} />
                    <Text style={styles.contactName}>{contact.name}</Text>
                  </View>
                  <View style={styles.contactRight}>
                    <Text style={styles.contactNumber}>{contact.number}</Text>
                    <Ionicons name="call" size={20} color={nyayaColors.light.accent} />
                  </View>
                </View>
              ))}
            </View>
          </Card>
        </Animated.View>

        {/* Legal Resources */}
        <Animated.View entering={FadeInUp.duration(600).delay(400)}>
          <Card>
            <Text style={styles.sectionTitle}>Legal Help</Text>
            <View style={styles.resourcesList}>
              {legalResources.map((resource, index) => (
                <View key={index} style={styles.resourceItem}>
                  <Text style={styles.resourceTitle}>{resource.title}</Text>
                  <Text style={styles.resourceDesc}>{resource.desc}</Text>
                </View>
              ))}
            </View>
          </Card>
        </Animated.View>

      </ScrollView>

      {/* Bottom Buttons */}
      <View style={styles.bottomBar}>
        <View style={styles.buttonRow}>
          <View style={styles.secondaryBtn}>
             <SecondaryButton label="Back" onPress={() => navigation.goBack()} />
          </View>
          <View style={styles.primaryBtn}>
             <PrimaryButton label="Continue" onPress={() => navigation.navigate(routes.contactInformation as never)} />
          </View>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 120, // Space for bottom bar
    gap: nyayaSpacing.xl,
    paddingTop: nyayaSpacing.xl,
  },
  header: {
    paddingHorizontal: nyayaSpacing.sm,
  },
  title: {
    color: nyayaColors.light.textOnDark,
    fontSize: nyayaTypography.size.xxl,
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  subtitle: {
    marginTop: nyayaSpacing.sm,
    color: nyayaColors.light.textOnDarkSecondary,
    fontSize: nyayaTypography.size.md,
    fontFamily: nyayaTypography.fontFamily.regular,
    lineHeight: nyayaTypography.lineHeight.md,
  },
  goldBorderCard: {
    borderColor: nyayaColors.light.accent,
    borderWidth: 1,
    boxShadow: '0px 8px 32px rgba(212, 175, 55, 0.15)',
    elevation: 8,
  },
  sectionTitle: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.lg,
    fontFamily: nyayaTypography.fontFamily.semibold,
    marginBottom: nyayaSpacing.lg,
  },
  rightsList: {
    gap: nyayaSpacing.md,
  },
  rightRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: nyayaSpacing.sm,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rightText: {
    flex: 1,
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.md,
    fontFamily: nyayaTypography.fontFamily.regular,
    lineHeight: nyayaTypography.lineHeight.md,
    paddingTop: 6, // align with icon
  },
  actionsList: {
    gap: nyayaSpacing.sm,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: nyayaSpacing.md,
    backgroundColor: 'rgba(255,255,255,0.02)',
    padding: nyayaSpacing.sm,
    borderRadius: nyayaRadius.md,
  },
  actionText: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.md,
    fontFamily: nyayaTypography.fontFamily.medium,
  },
  contactsGrid: {
    gap: nyayaSpacing.md,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: nyayaColors.light.background,
    padding: nyayaSpacing.md,
    borderRadius: nyayaRadius.md,
    borderWidth: 1,
    borderColor: nyayaColors.light.border,
  },
  contactLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: nyayaSpacing.md,
  },
  contactName: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.md,
    fontFamily: nyayaTypography.fontFamily.medium,
  },
  contactRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: nyayaSpacing.sm,
  },
  contactNumber: {
    color: nyayaColors.light.accent,
    fontSize: nyayaTypography.size.md,
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  resourcesList: {
    gap: nyayaSpacing.md,
  },
  resourceItem: {
    borderLeftWidth: 3,
    borderLeftColor: nyayaColors.light.accent,
    paddingLeft: nyayaSpacing.md,
    paddingVertical: 4,
  },
  resourceTitle: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.md,
    fontFamily: nyayaTypography.fontFamily.semibold,
  },
  resourceDesc: {
    marginTop: 4,
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    fontFamily: nyayaTypography.fontFamily.regular,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: nyayaSpacing.lg,
    paddingBottom: nyayaSpacing.xl,
    backgroundColor: nyayaColors.light.background,
    borderTopWidth: 1,
    borderTopColor: nyayaColors.light.border,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: nyayaSpacing.md,
  },
  secondaryBtn: {
    flex: 1,
  },
  primaryBtn: {
    flex: 2,
  },
});
