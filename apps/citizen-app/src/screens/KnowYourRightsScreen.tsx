import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInUp, FadeInLeft } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

import { routes } from '../constants';
import { Screen, Card, PrimaryButton, SecondaryButton, SectionHeader } from '../components';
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
  ];

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <Animated.View entering={FadeInDown.duration(600)} style={styles.header}>
          <SectionHeader
            eyebrow="Empowerment"
            title="Know Your Rights"
            subtitle="Understand your legal rights and recommended next steps before submitting your complaint."
          />
        </Animated.View>

        {/* Your Rights Timeline */}
        <Animated.View entering={FadeInUp.duration(600).delay(100)}>
          <Card style={styles.goldBorderCard}>
            <LinearGradient
              colors={['rgba(212, 175, 55, 0.05)', 'transparent']}
              style={StyleSheet.absoluteFill}
            />
            <Text style={styles.sectionTitle}>Fundamental Rights</Text>
            <View style={styles.timelineContainer}>
              {rights.map((right, index) => (
                <Animated.View entering={FadeInLeft.duration(500).delay(300 + index * 100)} key={right.id} style={styles.timelineRow}>
                  <View style={styles.timelineConnector}>
                    <View style={styles.timelineDot}>
                      <Ionicons name={right.icon} size={16} color={nyayaColors.light.background} />
                    </View>
                    {index !== rights.length - 1 && <View style={styles.timelineLine} />}
                  </View>
                  <View style={styles.timelineContent}>
                    <Text style={styles.timelineText}>{right.text}</Text>
                  </View>
                </Animated.View>
              ))}
            </View>
          </Card>
        </Animated.View>

        {/* Emergency Contacts - Deep Red/Gold Gradients */}
        <Animated.View entering={FadeInUp.duration(600).delay(200)}>
          <View style={styles.emergencyGrid}>
            {emergencyContacts.map((contact, index) => (
              <Animated.View entering={FadeInUp.duration(500).delay(400 + index * 100)} key={index} style={styles.emergencyCardWrap}>
                <LinearGradient
                  colors={['rgba(153, 27, 27, 0.9)', 'rgba(28, 37, 65, 0.9)']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.emergencyCard}
                >
                  <Ionicons name={contact.icon} size={28} color={nyayaColors.light.accent} />
                  <View style={styles.emergencyTextWrap}>
                    <Text style={styles.emergencyName}>{contact.name}</Text>
                    <Text style={styles.emergencyNumber}>{contact.number}</Text>
                  </View>
                  <View style={styles.emergencyCallBtn}>
                    <Ionicons name="call" size={18} color={nyayaColors.light.background} />
                  </View>
                </LinearGradient>
              </Animated.View>
            ))}
          </View>
        </Animated.View>

        {/* Recommended Actions */}
        <Animated.View entering={FadeInUp.duration(600).delay(300)}>
          <Card style={styles.actionCard}>
            <Text style={styles.sectionTitle}>Immediate Actions</Text>
            <View style={styles.actionsList}>
              {recommendedActions.map((action, index) => (
                <View key={index} style={styles.actionRow}>
                  <View style={styles.actionCheck}>
                    <Ionicons name="checkmark" size={16} color={nyayaColors.light.background} />
                  </View>
                  <Text style={styles.actionText}>{action}</Text>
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
    paddingBottom: 140, // Space for bottom bar
    gap: nyayaSpacing.xl,
    paddingTop: nyayaSpacing.lg,
  },
  header: {
    paddingHorizontal: nyayaSpacing.sm,
  },
  goldBorderCard: {
    borderColor: 'rgba(212, 175, 55, 0.4)',
    borderWidth: 1,
    boxShadow: '0px 12px 32px rgba(212, 175, 55, 0.15)',
    elevation: 8,
    overflow: 'hidden',
  },
  sectionTitle: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.lg,
    fontFamily: nyayaTypography.fontFamily.bold,
    marginBottom: nyayaSpacing.xl,
  },
  
  // Timeline Styles
  timelineContainer: {
    paddingLeft: nyayaSpacing.sm,
  },
  timelineRow: {
    flexDirection: 'row',
  },
  timelineConnector: {
    width: 32,
    alignItems: 'center',
  },
  timelineDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: nyayaColors.light.accent,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0px 0px 12px rgba(212, 175, 55, 0.6)',
    zIndex: 2,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: 'rgba(212, 175, 55, 0.3)',
    marginVertical: 4,
    minHeight: 24,
  },
  timelineContent: {
    flex: 1,
    paddingLeft: nyayaSpacing.lg,
    paddingBottom: nyayaSpacing.xl, // creates space between items
  },
  timelineText: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.md,
    fontFamily: nyayaTypography.fontFamily.medium,
    lineHeight: 24,
    paddingTop: 4,
  },

  // Emergency Cards
  emergencyGrid: {
    gap: nyayaSpacing.md,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  emergencyCardWrap: {
    width: '100%',
  },
  emergencyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: nyayaSpacing.lg,
    borderRadius: nyayaRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
    boxShadow: '0px 8px 24px rgba(153, 27, 27, 0.3)',
    gap: nyayaSpacing.md,
  },
  emergencyTextWrap: {
    flex: 1,
  },
  emergencyName: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    fontFamily: nyayaTypography.fontFamily.medium,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  emergencyNumber: {
    color: nyayaColors.light.text,
    fontSize: 24,
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  emergencyCallBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: nyayaColors.light.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Actions
  actionCard: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  actionsList: {
    gap: nyayaSpacing.md,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: nyayaSpacing.md,
    backgroundColor: 'rgba(255,255,255,0.03)',
    padding: nyayaSpacing.md,
    borderRadius: nyayaRadius.md,
  },
  actionCheck: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: nyayaColors.light.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.md,
    fontFamily: nyayaTypography.fontFamily.medium,
  },

  // Bottom Bar
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: nyayaSpacing.lg,
    paddingBottom: nyayaSpacing.xxl,
    backgroundColor: 'rgba(11, 19, 43, 0.9)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: nyayaSpacing.md,
    maxWidth: 600,
    alignSelf: 'center',
    width: '100%',
  },
  secondaryBtn: {
    flex: 1,
  },
  primaryBtn: {
    flex: 2,
  },
});
