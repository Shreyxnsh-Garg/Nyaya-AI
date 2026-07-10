import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

import { routes } from '../constants';
import { ActionTile, BrandMark, Card, PrimaryButton, Screen, SectionHeader, StatusBadge } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import type { MainTabParamList } from '../types';
import { useResponsiveLayout } from '../hooks';

type Props = BottomTabScreenProps<MainTabParamList, 'HomeDashboard'>;

export function HomeDashboardScreen({ navigation }: Props) {
  const { isDesktop } = useResponsiveLayout();

  return (
    <Screen variant="dashboard">
      <View style={styles.layout}>
        <View style={styles.heroPanel}>
          <View style={styles.heroTopRow}>
            <View style={styles.brandRow}>
              <BrandMark size={72} showWordmark={false} />
              <View>
                <Text style={styles.eyebrow}>Nyaya AI</Text>
                <Text style={styles.heroTitle}>Welcome back.</Text>
              </View>
            </View>
            <StatusBadge label="Case in progress" variant="warning" />
          </View>

          <Text style={styles.heroCopy}>
            A guided legal help workspace for citizens, officers, and support centers. Clear next steps, trusted actions,
            and responsive layouts for every device.
          </Text>

          <View style={styles.heroActions}>
            <PrimaryButton label="Start legal help" onPress={() => navigation.getParent()?.navigate(routes.startLegalHelp as never)} />
          </View>
        </View>

        <View style={[styles.contentGrid, isDesktop && styles.contentGridDesktop]}>
          <View style={[styles.cardItem, isDesktop && styles.cardItemDesktop]}>
            <Card>
            <SectionHeader eyebrow="Case progress" title="Guided support at every step" subtitle="A clean milestone layout for complaint intake and follow-up." />
            <View style={styles.timeline}>
              {['Start', 'Evidence', 'Review', 'Submit'].map((step, index) => (
                <View key={step} style={styles.timelineItem}>
                  <View style={[styles.timelineDot, index < 2 && styles.timelineDotActive]}>
                    <Text style={styles.timelineDotText}>{index + 1}</Text>
                  </View>
                  <Text style={styles.timelineLabel}>{step}</Text>
                </View>
              ))}
            </View>
            </Card>
          </View>

          <View style={[styles.cardItem, isDesktop && styles.cardItemDesktop]}>
            <Card>
            <SectionHeader eyebrow="Quick actions" title="What do you need today?" subtitle="Direct entry points for common legal tasks." />
            <View style={[styles.quickGrid, isDesktop && styles.quickGridDesktop]}>
              <ActionTile title="Start legal help" subtitle="Begin a guided intake flow" icon="mic-outline" onPress={() => navigation.getParent()?.navigate(routes.startLegalHelp as never)} />
              <ActionTile title="My cases" subtitle="Review active matters" icon="folder-open-outline" onPress={() => navigation.navigate(routes.trackCase)} />
              <ActionTile title="Know your rights" subtitle="Read simple guidance" icon="book-outline" onPress={() => navigation.navigate(routes.profile)} />
              <ActionTile title="Emergency help" subtitle="Access urgent support" icon="call-outline" />
            </View>
            </Card>
          </View>

          <View style={styles.cardItemFullWidth}>
            <Card>
            <SectionHeader eyebrow="Recent activity" title="Latest updates" subtitle="A future data feed can slot in here without changing layout." />
            <View style={styles.activityList}>
              <View style={styles.activityItem}>
                <Text style={styles.activityTitle}>Case #NY1234</Text>
                <Text style={styles.activityCopy}>Status: In progress • Updated 2 hours ago</Text>
              </View>
              <View style={styles.activityItem}>
                <Text style={styles.activityTitle}>Document review ready</Text>
                <Text style={styles.activityCopy}>Officer review placeholder • Pending action</Text>
              </View>
            </View>
            </Card>
          </View>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  layout: {
    gap: nyayaSpacing.xl,
  },
  heroPanel: {
    borderRadius: 28,
    padding: nyayaSpacing.xl,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: nyayaSpacing.md,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: nyayaSpacing.md,
  },
  eyebrow: {
    color: nyayaColors.light.accent,
    fontSize: nyayaTypography.size.xs,
    lineHeight: nyayaTypography.lineHeight.xs,
    fontFamily: nyayaTypography.fontFamily.semibold,
    fontWeight: nyayaTypography.weight.semibold,
    letterSpacing: 1.8,
    textTransform: 'uppercase',
  },
  heroTitle: {
    marginTop: 2,
    color: nyayaColors.light.textOnDark,
    fontSize: nyayaTypography.size.display,
    lineHeight: nyayaTypography.lineHeight.display,
    fontFamily: nyayaTypography.fontFamily.bold,
    fontWeight: nyayaTypography.weight.bold,
  },
  heroCopy: {
    marginTop: nyayaSpacing.lg,
    color: nyayaColors.light.textOnDarkSecondary,
    fontSize: nyayaTypography.size.lg,
    lineHeight: nyayaTypography.lineHeight.xl,
    maxWidth: 820,
    fontFamily: nyayaTypography.fontFamily.regular,
  },
  heroActions: {
    marginTop: nyayaSpacing.xl,
    alignItems: 'flex-start',
  },
  contentGrid: {
    gap: nyayaSpacing.lg,
  },
  contentGridDesktop: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cardItem: {
    width: '100%',
  },
  cardItemDesktop: {
    flexBasis: '49%',
  },
  cardItemFullWidth: {
    width: '100%',
  },
  quickGrid: {
    gap: nyayaSpacing.md,
  },
  quickGridDesktop: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  activityList: {
    gap: nyayaSpacing.md,
  },
  activityItem: {
    paddingVertical: nyayaSpacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: nyayaColors.light.border,
  },
  activityTitle: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.md,
    lineHeight: nyayaTypography.lineHeight.md,
    fontFamily: nyayaTypography.fontFamily.semibold,
    fontWeight: nyayaTypography.weight.semibold,
  },
  activityCopy: {
    marginTop: 4,
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    lineHeight: nyayaTypography.lineHeight.sm,
    fontFamily: nyayaTypography.fontFamily.regular,
  },
  timeline: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: nyayaSpacing.md,
    marginTop: nyayaSpacing.md,
  },
  timelineItem: {
    minWidth: 112,
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: nyayaSpacing.xs,
  },
  timelineDot: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: nyayaColors.light.surfaceSoft,
    borderWidth: 1,
    borderColor: nyayaColors.light.border,
  },
  timelineDotActive: {
    backgroundColor: nyayaColors.light.primary,
    borderColor: nyayaColors.light.primary,
  },
  timelineDotText: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.xs,
    fontFamily: nyayaTypography.fontFamily.bold,
    fontWeight: nyayaTypography.weight.bold,
  },
  timelineLabel: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    lineHeight: nyayaTypography.lineHeight.sm,
    fontFamily: nyayaTypography.fontFamily.medium,
  },
});