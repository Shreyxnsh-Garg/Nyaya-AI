import React from 'react';
import { StyleSheet, Text, View, ScrollView, Image } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Animated, { FadeInDown, FadeInUp, FadeIn } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

import { routes } from '../constants';
import { Card, PrimaryButton, SecondaryButton, Screen, SectionHeader, StatusBadge, IconButton } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import { nyayaRadius } from '../theme/radius';
import type { RootStackParamList } from '../types';
import { useAppState } from '../state/AppStateContext';

type Props = NativeStackScreenProps<RootStackParamList, 'ReviewCase'>;

export function ReviewCaseScreen({ navigation }: Props) {
  const { state, submitComplaint } = useAppState();
  
  const complaint = state.activeComplaint;
  const profile = state.profile;

  const handleSubmit = () => {
    if (!complaint) return;
    submitComplaint(complaint);
    navigation.navigate(routes.submittedSuccessfully as never);
  };

  if (!complaint) {
    return (
      <Screen>
        <Text style={styles.emptyText}>No active complaint to review.</Text>
      </Screen>
    );
  }

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Animated.View entering={FadeInDown.duration(600)}>
          <View style={styles.officialHeader}>
            <View style={styles.officialBadge}>
              <Ionicons name="shield-checkmark" size={24} color={nyayaColors.light.accent} />
            </View>
            <View>
              <Text style={styles.officialTitle}>OFFICIAL COMPLAINT DRAFT</Text>
              <Text style={styles.officialSubtitle}>Verify all details before final submission.</Text>
            </View>
          </View>
        </Animated.View>
        
        {/* Complaint Summary */}
        <Animated.View entering={FadeInUp.duration(600).delay(150)}>
          <Card style={styles.cardSpacing} variant="glass">
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Complaint Summary</Text>
              <IconButton accessibilityLabel="Edit Summary" icon="create-outline" onPress={() => navigation.navigate(routes.aiConversation as never)} />
            </View>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>AI Summary</Text>
              <Text style={styles.aiSummaryText}>
                {complaint.aiSummary || complaint.description || 'N/A'}
              </Text>
            </View>
            
            <View style={styles.multiColRow}>
              <View style={styles.col}>
                <Text style={styles.detailLabel}>Category</Text>
                <Text style={styles.detailValue}>{complaint.category || 'Uncategorized'}</Text>
              </View>
              <View style={styles.col}>
                <Text style={styles.detailLabel}>Priority</Text>
                <StatusBadge 
                  label={complaint.priority || 'Medium'} 
                  variant={(complaint.priority === 'High' || complaint.priority === 'Emergency') ? 'danger' : 'info'} 
                />
              </View>
              <View style={styles.col}>
                <Text style={styles.detailLabel}>Department</Text>
                <Text style={styles.detailValue}>{complaint.department || 'General'}</Text>
              </View>
            </View>

            <View style={[styles.multiColRow, { marginTop: nyayaSpacing.md }]}>
              <View style={styles.col}>
                <Text style={styles.detailLabel}>Incident Date</Text>
                <Text style={styles.detailValue}>{complaint.incidentDate || 'N/A'}</Text>
              </View>
              <View style={styles.col}>
                <Text style={styles.detailLabel}>Incident Time</Text>
                <Text style={styles.detailValue}>{complaint.incidentTime || 'N/A'}</Text>
              </View>
              <View style={styles.col}>
                <Text style={styles.detailLabel}>Incident Location</Text>
                <Text style={styles.detailValue}>{complaint.location || 'N/A'}</Text>
              </View>
            </View>
          </Card>
        </Animated.View>

        {/* Evidence */}
        <Animated.View entering={FadeInUp.duration(600).delay(250)}>
          <Card style={styles.cardSpacing} variant="glass">
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Uploaded Evidence</Text>
              <IconButton accessibilityLabel="Edit Evidence" icon="create-outline" onPress={() => navigation.navigate(routes.evidenceCollection as never)} />
            </View>
            
            {complaint.evidence.length > 0 ? (
              <View>
                <Text style={styles.detailValue}>{complaint.evidence.length} file(s) attached.</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.evidenceThumbnails}>
                  {complaint.evidence.map(e => (
                    <View key={e.id} style={styles.thumbnail}>
                      {e.type === 'photo' ? (
                        <React.Fragment>
                          <Ionicons name="image" size={24} color={nyayaColors.light.primary} style={{position: 'absolute'}} />
                          <Image source={{ uri: e.uri }} style={styles.thumbnailImage} />
                        </React.Fragment>
                      ) : (
                        <Ionicons name="document-text" size={24} color={nyayaColors.light.primary} />
                      )}
                    </View>
                  ))}
                </ScrollView>
              </View>
            ) : (
              <Text style={styles.detailValue}>No evidence uploaded.</Text>
            )}
          </Card>
        </Animated.View>

        {/* Contact Information */}
        <Animated.View entering={FadeInUp.duration(600).delay(350)}>
          <Card style={styles.cardSpacing} variant="glass">
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Contact Information</Text>
              <IconButton accessibilityLabel="Edit Contact Info" icon="create-outline" onPress={() => navigation.navigate(routes.contactInformation as never)} />
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Full Name</Text>
              <Text style={styles.detailValue}>{profile?.name || 'N/A'}</Text>
            </View>
            <View style={styles.multiColRow}>
              <View style={styles.col}>
                <Text style={styles.detailLabel}>Phone Number</Text>
                <Text style={styles.detailValue}>{profile?.phone || 'N/A'}</Text>
              </View>
              <View style={styles.col}>
                <Text style={styles.detailLabel}>Email Address</Text>
                <Text style={styles.detailValue}>{profile?.email || 'N/A'}</Text>
              </View>
            </View>
          </Card>
        </Animated.View>

      </ScrollView>

      {/* Fixed bottom floating action area */}
      <Animated.View entering={FadeIn.duration(600).delay(400)} style={styles.fixedBottom}>
        <View style={styles.buttonRow}>
          <View style={styles.secondaryBtn}>
            <SecondaryButton label="Back" onPress={() => navigation.goBack()} />
          </View>
          <View style={styles.primaryBtn}>
            <PrimaryButton 
              label="Submit Complaint" 
              onPress={handleSubmit} 
              icon="checkmark-circle"
            />
          </View>
        </View>
      </Animated.View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  emptyText: {
    color: nyayaColors.light.text,
    textAlign: 'center',
    marginTop: 40,
    fontFamily: nyayaTypography.fontFamily.medium,
  },
  scrollContent: {
    paddingBottom: 140, // Account for fixed bottom button
  },
  officialHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: nyayaSpacing.md,
    marginBottom: nyayaSpacing.xl,
    padding: nyayaSpacing.md,
    backgroundColor: 'rgba(212, 175, 55, 0.05)',
    borderRadius: nyayaRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
  },
  officialBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.4)',
  },
  officialTitle: {
    color: nyayaColors.light.accent,
    fontSize: nyayaTypography.size.md,
    fontFamily: nyayaTypography.fontFamily.bold,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  officialSubtitle: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    fontFamily: nyayaTypography.fontFamily.regular,
    marginTop: 2,
  },
  cardSpacing: {
    marginBottom: nyayaSpacing.lg,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: nyayaSpacing.md,
    borderBottomWidth: 1,
    borderBottomColor: nyayaColors.light.border,
    paddingBottom: nyayaSpacing.sm,
  },
  cardTitle: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.lg,
    fontFamily: nyayaTypography.fontFamily.semibold,
  },
  detailRow: {
    marginBottom: nyayaSpacing.md,
  },
  multiColRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: nyayaSpacing.md,
  },
  col: {
    flex: 1,
    minWidth: 120,
    marginBottom: nyayaSpacing.xs,
  },
  detailLabel: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.xs,
    fontFamily: nyayaTypography.fontFamily.semibold,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  detailValue: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.md,
    fontFamily: nyayaTypography.fontFamily.medium,
  },
  aiSummaryText: {
    color: nyayaColors.light.textOnDark,
    fontSize: nyayaTypography.size.md,
    fontFamily: nyayaTypography.fontFamily.regular,
    lineHeight: nyayaTypography.lineHeight.md,
    backgroundColor: nyayaColors.light.surfaceSoft,
    padding: nyayaSpacing.md,
    borderRadius: nyayaRadius.md,
    borderLeftWidth: 3,
    borderLeftColor: nyayaColors.light.accent,
  },
  evidenceThumbnails: {
    gap: nyayaSpacing.sm,
    paddingVertical: nyayaSpacing.md,
  },
  thumbnail: {
    width: 64,
    height: 64,
    borderRadius: nyayaRadius.md,
    backgroundColor: nyayaColors.light.backgroundSoft,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: nyayaColors.light.border,
    overflow: 'hidden',
    marginRight: nyayaSpacing.sm,
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  fixedBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: nyayaSpacing.lg,
    paddingTop: nyayaSpacing.xl,
    paddingBottom: nyayaSpacing.xxl,
    backgroundColor: nyayaColors.light.background,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
    boxShadow: '0px -10px 30px rgba(11, 19, 43, 0.8)',
    elevation: 20,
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