import React from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';

import { Card, SelectableCard, EmptyState, Screen, SectionHeader, StatusBadge, PrimaryButton } from '../components';
import Animated, { FadeInUp, Layout } from 'react-native-reanimated';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import type { MainTabParamList } from '../types';
import { useAppState } from '../state/AppStateContext';
import { useLanguage } from '../i18n/LanguageContext';

type Props = BottomTabScreenProps<MainTabParamList, 'TrackCase'>;

export function TrackCaseScreen(_props: Props) {
  const { state } = useAppState();
  const { t } = useLanguage();
  const navigation = useNavigation();
  
  const allCases = [...state.cases, ...state.drafts].sort((a, b) => b.updatedAt - a.updatedAt);

  return (
    <Screen variant="default">
      <SectionHeader title="Track Cases" subtitle="Monitor the status of your submitted requests." />
      
      {allCases.length === 0 ? (
        <Card>
          <EmptyState title="No cases found" description="When you submit a complaint or save a draft, it will appear here." />
        </Card>
      ) : (
          <View style={styles.list}>
            {allCases.map((caseItem, index) => (
              <Animated.View key={caseItem.id} entering={FadeInUp.duration(500).delay(index * 100)} layout={Layout.springify()}>
                <SelectableCard 
                  onPress={() => (navigation as any).navigate('TrackCaseDetails', { complaintId: caseItem.id })}
                >
              <View style={styles.cardHeader}>
                <Text style={styles.caseTitle}>{caseItem.title || caseItem.category || 'Pending Assignment'}</Text>
                <StatusBadge 
                  label={caseItem.status} 
                  variant={caseItem.status === 'Draft' ? 'info' : (caseItem.status === 'Resolved' ? 'success' : 'warning')} 
                />
              </View>
              
              <View style={styles.caseMetaRow}>
                <Text style={styles.caseIdText}>{caseItem.id.startsWith('CASE-') ? caseItem.id : 'DRAFT'}</Text>
                <Text style={styles.dateText}>Submitted: {new Date(caseItem.createdAt).toLocaleDateString()}</Text>
              </View>
              
              {caseItem.department && (
                <View style={[styles.caseMetaRow, { marginTop: 0 }]}>
                  <Text style={styles.dateText}>Department: {caseItem.department}</Text>
                </View>
              )}

              <Text style={styles.caseDescription} numberOfLines={2}>
                {caseItem.aiSummary || caseItem.description || 'No description available'}
              </Text>
              
              <View style={styles.timeline}>
                <Text style={styles.timelineTitle}>Status Progress:</Text>
                <View style={styles.progressRow}>
                  <Text style={styles.progressStep}>{caseItem.status === 'Draft' ? 'Draft Saved' : 'Submitted'}</Text>
                  {caseItem.status !== 'Draft' && (
                    <Text style={styles.progressStep}> → Assigned</Text>
                  )}
                  {caseItem.status === 'Resolved' && (
                    <Text style={styles.progressStep}> → Resolved</Text>
                  )}
                </View>
              </View>
              
              <View style={styles.footerRow}>
                <Text style={styles.dateText}>Last updated: {new Date(caseItem.updatedAt).toLocaleDateString()}</Text>
                <View style={{ width: 140 }}>
                  <PrimaryButton 
                    label="View Details" 
                    onPress={() => (navigation as any).navigate('TrackCaseDetails', { complaintId: caseItem.id })} 
                  />
                </View>
              </View>
              
                </SelectableCard>
              </Animated.View>
            ))}
          </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: nyayaSpacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: nyayaSpacing.sm,
  },
  caseTitle: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.lg,
    fontFamily: nyayaTypography.fontFamily.semibold,
    flex: 1,
    marginRight: nyayaSpacing.sm,
  },
  caseDescription: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    fontFamily: nyayaTypography.fontFamily.regular,
    lineHeight: nyayaTypography.lineHeight.md,
    marginBottom: nyayaSpacing.md,
  },
  timeline: {
    marginTop: nyayaSpacing.sm,
    paddingTop: nyayaSpacing.sm,
    borderTopWidth: 1,
    borderTopColor: nyayaColors.light.border,
  },
  timelineTitle: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.xs,
    fontFamily: nyayaTypography.fontFamily.medium,
    marginBottom: 4,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressStep: {
    color: nyayaColors.light.primary,
    fontSize: nyayaTypography.size.sm,
    fontFamily: nyayaTypography.fontFamily.semibold,
  },
  dateText: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.xs,
    fontFamily: nyayaTypography.fontFamily.regular,
  },
  caseMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: nyayaSpacing.sm,
  },
  caseIdText: {
    color: nyayaColors.light.accent,
    fontSize: nyayaTypography.size.xs,
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: nyayaSpacing.md,
    paddingTop: nyayaSpacing.sm,
    borderTopWidth: 1,
    borderTopColor: nyayaColors.light.border,
  },
  viewDetailsText: {
    color: nyayaColors.light.primary,
    fontSize: nyayaTypography.size.sm,
    fontFamily: nyayaTypography.fontFamily.semibold,
  }
});