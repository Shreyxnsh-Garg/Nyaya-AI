import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Animated, { FadeInDown, FadeInUp, FadeIn, useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

import { Card, PrimaryButton, SecondaryButton, Screen, SectionHeader, StatusBadge } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import { nyayaRadius } from '../theme/radius';
import type { RootStackParamList } from '../types';
import { useAppState } from '../state/AppStateContext';
import type { CaseStatus } from '../types/models';

type Props = NativeStackScreenProps<RootStackParamList, 'TrackCaseDetails'>;

export function TrackCaseDetailsScreen({ route, navigation }: Props) {
  const { complaintId } = route.params;
  const { state } = useAppState();
  
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Find complaint in cases or drafts
  const complaint = state.cases.find(c => c.id === complaintId) || state.drafts.find(c => c.id === complaintId);

  const handleRefresh = () => {
    setIsRefreshing(true);
    // Simulate refresh for UI
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  if (!complaint) {
    return (
      <Screen>
        <Text style={styles.errorText}>Complaint not found.</Text>
        <View style={{ marginTop: 20 }}>
          <SecondaryButton label="Back" onPress={() => navigation.goBack()} />
        </View>
      </Screen>
    );
  }

  const formatDate = (ts: number) => {
    const d = new Date(ts);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) + ' ' +
           d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  };

  const timelineStages: { label: string; status: CaseStatus | 'Draft' }[] = [
    { label: 'Complaint Submitted', status: 'Submitted' },
    { label: 'Assigned', status: 'Assigned' },
    { label: 'Under Review', status: 'Reviewing' },
    { label: 'Investigation', status: 'Reviewing' }, 
    { label: 'Resolved', status: 'Resolved' },
  ];

  const getStepIndex = (status: CaseStatus) => {
    if (status === 'Draft') return -1;
    if (status === 'Submitted') return 0;
    if (status === 'Assigned') return 1;
    if (status === 'Reviewing') return 2;
    if (status === 'Resolved') return 4;
    return 0; // fallback
  };

  const currentStepIndex = getStepIndex(complaint.status);
  
  // Calculate completion
  let totalFields = 4; // summary, category, description, evidence
  let filledFields = 0;
  if (complaint.aiSummary) filledFields++;
  if (complaint.category) filledFields++;
  if (complaint.description) filledFields++;
  if (complaint.evidence && complaint.evidence.length > 0) filledFields++;
  
  const completionPercentage = Math.round((filledFields / totalFields) * 100);

  // Pulse animation for the current timeline dot
  const pulseValue = useSharedValue(1);
  React.useEffect(() => {
    pulseValue.value = withRepeat(
      withTiming(1.3, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, []);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseValue.value }],
    opacity: 1 - (pulseValue.value - 1) * 2, // fades out as it grows
  }));

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Animated.View entering={FadeInDown.duration(600)}>
          <SectionHeader 
            title="Case Details" 
            subtitle="Track the current status and detailed information of your case." 
          />
        </Animated.View>

        <Animated.View entering={FadeInUp.duration(600).delay(100)}>
          <View style={styles.completionBadge}>
            <Ionicons name="checkmark-done-circle" size={20} color={nyayaColors.light.success} />
            <Text style={styles.completionText}>Case Completion: {completionPercentage}%</Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInUp.duration(600).delay(150)}>
          <Card style={styles.cardSpacing} variant="glass">
            <View style={styles.headerRow}>
              <View>
                <Text style={styles.detailLabel}>Case ID</Text>
                <Text style={styles.idText}>{complaint.id.startsWith('CASE-') ? complaint.id : 'DRAFT'}</Text>
              </View>
              <StatusBadge 
                label={complaint.status} 
                variant={complaint.status === 'Draft' ? 'info' : (complaint.status === 'Resolved' ? 'success' : 'warning')} 
              />
            </View>
            
            <View style={styles.divider} />
            
            <View style={styles.multiColRow}>
              <View style={styles.col}>
                <Text style={styles.detailLabel}>Category</Text>
                <Text style={styles.detailValue}>{complaint.category || 'Pending Assignment'}</Text>
              </View>
              <View style={styles.col}>
                <Text style={styles.detailLabel}>Priority</Text>
                <StatusBadge 
                  label={complaint.priority || 'Pending Assignment'} 
                  variant={(complaint.priority === 'High' || complaint.priority === 'Emergency') ? 'danger' : 'info'} 
                />
              </View>
            </View>

            <View style={[styles.multiColRow, { marginTop: nyayaSpacing.md }]}>
              <View style={styles.col}>
                <Text style={styles.detailLabel}>Assigned Department</Text>
                <Text style={styles.detailValue}>{complaint.department || 'Pending Assignment'}</Text>
              </View>
              <View style={styles.col}>
                <Text style={styles.detailLabel}>Assigned Officer</Text>
                <Text style={styles.detailValue}>Pending Assignment</Text>
              </View>
            </View>

            <View style={[styles.multiColRow, { marginTop: nyayaSpacing.md }]}>
              <View style={styles.col}>
                <Text style={styles.detailLabel}>Date Submitted</Text>
                <Text style={styles.detailValue}>{formatDate(complaint.createdAt)}</Text>
              </View>
              <View style={styles.col}>
                <Text style={styles.detailLabel}>Last Updated</Text>
                <Text style={styles.detailValue}>{formatDate(complaint.updatedAt)}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.multiColRow}>
              <View style={styles.col}>
                <Text style={styles.detailLabel}>Incident Date</Text>
                <Text style={styles.detailValue}>{complaint.incidentDate || 'Pending Assignment'}</Text>
              </View>
              <View style={styles.col}>
                <Text style={styles.detailLabel}>Incident Time</Text>
                <Text style={styles.detailValue}>{complaint.incidentTime || 'Pending Assignment'}</Text>
              </View>
              <View style={styles.col}>
                <Text style={styles.detailLabel}>Incident Location</Text>
                <Text style={styles.detailValue}>{complaint.location || 'Pending Assignment'}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <Text style={[styles.detailLabel, { marginBottom: nyayaSpacing.sm }]}>Contact Information</Text>
            <View style={styles.multiColRow}>
              <View style={styles.col}>
                <Text style={styles.detailLabel}>Full Name</Text>
                <Text style={styles.detailValue}>{state.profile?.name || 'Pending Assignment'}</Text>
              </View>
              <View style={styles.col}>
                <Text style={styles.detailLabel}>Phone Number</Text>
                <Text style={styles.detailValue}>{state.profile?.phone || 'Pending Assignment'}</Text>
              </View>
              <View style={styles.col}>
                <Text style={styles.detailLabel}>Email Address</Text>
                <Text style={styles.detailValue}>{state.profile?.email || 'N/A'}</Text>
              </View>
            </View>
          </Card>
        </Animated.View>

        {/* Complaint Summary & Evidence */}
        <Animated.View entering={FadeInUp.duration(600).delay(250)}>
          <Card style={styles.cardSpacing} variant="glass">
             <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Complaint Summary</Text>
              <Text style={styles.aiSummaryText}>
                {complaint.description || 'No description available'}
              </Text>
            </View>

             <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>AI Summary</Text>
              <Text style={styles.aiSummaryText}>
                {complaint.aiSummary || 'N/A'}
              </Text>
            </View>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Evidence Attached</Text>
              <View style={styles.evidenceBadge}>
                <Ionicons name="folder" size={16} color={nyayaColors.light.primary} />
                <Text style={styles.evidenceText}>{complaint.evidence.length} Files</Text>
              </View>
            </View>
          </Card>
        </Animated.View>

        {/* Timeline */}
        <Animated.View entering={FadeInUp.duration(600).delay(350)}>
          <Card style={styles.cardSpacing} variant="glass">
            <Text style={[styles.cardTitle, { marginBottom: nyayaSpacing.md }]}>Progress Timeline</Text>
            <View style={styles.timelineContainer}>
              {timelineStages.map((stage, index) => {
                const isCompleted = currentStepIndex >= index;
                const isCurrent = currentStepIndex === index;
                const isDraft = currentStepIndex === -1;
                
                return (
                  <View key={index} style={styles.timelineItem}>
                    <View style={styles.timelineIconContainer}>
                      {isCurrent && !isDraft && (
                        <Animated.View style={[styles.timelinePulse, pulseStyle]} />
                      )}
                      <View style={[
                        styles.timelineDot,
                        isCompleted && !isDraft ? styles.timelineDotActive : null,
                        isCurrent && !isDraft ? styles.timelineDotCurrent : null
                      ]}>
                        {isCompleted && !isDraft && <Ionicons name="checkmark" size={12} color="#fff" />}
                      </View>
                      {index < timelineStages.length - 1 && (
                        <View style={[
                          styles.timelineLine,
                          currentStepIndex > index && !isDraft ? styles.timelineLineActive : null
                        ]} />
                      )}
                    </View>
                    <View style={styles.timelineContent}>
                      <Text style={[
                        styles.timelineLabel,
                        isCurrent && !isDraft ? styles.timelineLabelCurrent : null,
                        isCompleted && !isDraft ? styles.timelineLabelActive : null
                      ]}>
                        {stage.label}
                      </Text>
                    </View>
                  </View>
                );
              })}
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
              label={isRefreshing ? "Refreshing..." : "Refresh Status"} 
              onPress={handleRefresh} 
              icon="refresh"
              disabled={isRefreshing}
            />
          </View>
        </View>
      </Animated.View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  errorText: {
    color: nyayaColors.light.danger,
    textAlign: 'center',
    marginTop: 40,
    fontFamily: nyayaTypography.fontFamily.medium,
  },
  scrollContent: {
    paddingBottom: 140, // Account for fixed bottom button
  },
  completionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    paddingHorizontal: nyayaSpacing.md,
    paddingVertical: nyayaSpacing.sm,
    borderRadius: nyayaRadius.md,
    gap: nyayaSpacing.sm,
    marginBottom: nyayaSpacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.2)',
  },
  completionText: {
    color: nyayaColors.light.success,
    fontSize: nyayaTypography.size.md,
    fontFamily: nyayaTypography.fontFamily.semibold,
  },
  cardSpacing: {
    marginBottom: nyayaSpacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  idText: {
    color: nyayaColors.light.accent,
    fontSize: nyayaTypography.size.md,
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginVertical: nyayaSpacing.md,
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
  evidenceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: nyayaSpacing.xs,
    backgroundColor: nyayaColors.light.surfaceSoft,
    paddingHorizontal: nyayaSpacing.md,
    paddingVertical: nyayaSpacing.sm,
    borderRadius: nyayaRadius.md,
    alignSelf: 'flex-start',
  },
  evidenceText: {
    color: nyayaColors.light.primary,
    fontSize: nyayaTypography.size.sm,
    fontFamily: nyayaTypography.fontFamily.medium,
  },
  cardTitle: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.lg,
    fontFamily: nyayaTypography.fontFamily.semibold,
  },
  timelineContainer: {
    paddingLeft: nyayaSpacing.sm,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: nyayaSpacing.md,
  },
  timelineIconContainer: {
    alignItems: 'center',
    width: 20,
    marginRight: nyayaSpacing.md,
  },
  timelineDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: nyayaColors.light.surfaceSoft,
    borderWidth: 2,
    borderColor: nyayaColors.light.border,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  timelinePulse: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: nyayaColors.light.accent,
    zIndex: 1,
  },
  timelineDotActive: {
    backgroundColor: nyayaColors.light.primary,
    borderColor: nyayaColors.light.primary,
  },
  timelineDotCurrent: {
    borderColor: nyayaColors.light.accent,
    backgroundColor: nyayaColors.light.accent,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: nyayaColors.light.border,
    position: 'absolute',
    top: 20,
    bottom: -nyayaSpacing.md, // Connect to next dot
    zIndex: 1,
  },
  timelineLineActive: {
    backgroundColor: nyayaColors.light.primary,
  },
  timelineContent: {
    flex: 1,
    paddingTop: 2,
  },
  timelineLabel: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.md,
    fontFamily: nyayaTypography.fontFamily.medium,
  },
  timelineLabelActive: {
    color: nyayaColors.light.text,
  },
  timelineLabelCurrent: {
    color: nyayaColors.light.accent,
    fontFamily: nyayaTypography.fontFamily.bold,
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
