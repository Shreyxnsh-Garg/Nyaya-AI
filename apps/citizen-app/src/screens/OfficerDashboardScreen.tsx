import React from 'react';
import { StyleSheet, Text, View, ScrollView, Platform, Dimensions } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { AnimatedBackground, BrandMark, Card, PrimaryButton, Screen, SectionHeader } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import { nyayaRadius } from '../theme/radius';
import { nyayaShadows } from '../theme/shadows';
import type { MainTabParamList } from '../types';
import { useResponsiveLayout } from '../hooks';
import { useAppState } from '../state/AppStateContext';

type Props = BottomTabScreenProps<MainTabParamList, 'HomeDashboard'>;

function StatCard({ title, value, icon, trend, delay, isDesktop }: any) {
  return (
    <Animated.View entering={FadeInUp.duration(600).delay(delay)} style={[styles.statCardWrapper, isDesktop && styles.statCardDesktop]}>
      <Card variant="glass" style={styles.statCard}>
        <View style={styles.statHeader}>
          <Text style={styles.statTitle}>{title}</Text>
          <View style={styles.statIconWrap}>
            <Ionicons name={icon} size={20} color={nyayaColors.light.primary} />
          </View>
        </View>
        <Text style={styles.statValue}>{value}</Text>
        {trend && (
          <View style={styles.trendWrap}>
            <Ionicons name="trending-up" size={14} color={nyayaColors.light.success} />
            <Text style={styles.trendText}>{trend}</Text>
          </View>
        )}
      </Card>
    </Animated.View>
  );
}

function PriorityCaseCard({ title, location, time, type, delay }: any) {
  return (
    <Animated.View entering={FadeInUp.duration(600).delay(delay)} style={styles.priorityCardWrap}>
      <Card variant="glass" style={styles.priorityCard}>
        <LinearGradient
          colors={['rgba(212, 175, 55, 0.15)', 'transparent']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.priorityHeader}>
          <View style={styles.priorityBadge}>
            <Ionicons name="warning" size={12} color="#1C2541" />
            <Text style={styles.priorityBadgeText}>URGENT</Text>
          </View>
          <Text style={styles.priorityTime}>{time}</Text>
        </View>
        <Text style={styles.priorityTitle}>{title}</Text>
        <Text style={styles.priorityType}>{type}</Text>
        <View style={styles.priorityLocationWrap}>
          <Ionicons name="location-outline" size={14} color={nyayaColors.light.textSecondary} />
          <Text style={styles.priorityLocation}>{location}</Text>
        </View>
      </Card>
    </Animated.View>
  );
}

export function OfficerDashboardScreen({ navigation }: Props) {
  const { isDesktop } = useResponsiveLayout();
  const { state } = useAppState();

  const currentDate = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <Screen variant="dashboard" hideBackButton>
      <AnimatedBackground />
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Officer App Bar */}
        <Animated.View entering={FadeInDown.duration(600)} style={styles.appBar}>
          <View style={styles.appBarLeft}>
            <BrandMark size={40} showWordmark={true} />
            <View style={styles.officerBadge}>
              <Text style={styles.officerBadgeText}>OFFICER PORTAL</Text>
            </View>
          </View>
          <View style={styles.appBarRight}>
            <View style={styles.notificationIcon}>
              <Ionicons name="notifications-outline" size={24} color={nyayaColors.light.text} />
              <View style={styles.notificationDot} />
            </View>
            <View style={styles.avatarWrap}>
              <Text style={styles.avatarText}>{state.profile?.name ? state.profile.name.substring(0, 2).toUpperCase() : 'OF'}</Text>
            </View>
          </View>
        </Animated.View>

        {/* Hero Section */}
        <Animated.View entering={FadeInDown.duration(600).delay(100)} style={styles.heroSection}>
          <Text style={styles.welcomeText}>Welcome back, {state.profile?.name || 'Officer'}</Text>
          <Text style={styles.dateText}>{currentDate}</Text>
        </Animated.View>

        {/* Stats Grid */}
        <View style={[styles.statsGrid, isDesktop && styles.statsGridDesktop]}>
          <StatCard title="Total Cases" value="142" icon="folder-open-outline" trend="+12% this week" delay={200} isDesktop={isDesktop} />
          <StatCard title="Pending Review" value="28" icon="time-outline" trend="+4 today" delay={300} isDesktop={isDesktop} />
          <StatCard title="High Priority" value="7" icon="alert-circle-outline" delay={400} isDesktop={isDesktop} />
          <StatCard title="Resolved Today" value="14" icon="checkmark-circle-outline" trend="+2 from yesterday" delay={500} isDesktop={isDesktop} />
        </View>

        <View style={[styles.mainLayout, isDesktop && styles.mainLayoutDesktop]}>
          {/* Left Column (Main) */}
          <View style={styles.leftColumn}>
            {/* Priority Cases */}
            <Animated.View entering={FadeInUp.duration(600).delay(600)}>
              <SectionHeader title="Priority Cases" subtitle="Requires immediate attention" />
              <View style={[styles.priorityGrid, isDesktop && styles.priorityGridDesktop]}>
                <PriorityCaseCard title="Assault Report" type="Domestic Violence" location="Sector 4, City Center" time="10 mins ago" delay={600} />
                <PriorityCaseCard title="Financial Scam" type="Cyber Fraud" location="Online / IP Logged" time="25 mins ago" delay={700} />
                <PriorityCaseCard title="Stolen Device" type="Phone Theft" location="Metro Station North" time="1 hour ago" delay={800} />
              </View>
            </Animated.View>

            {/* Recent Complaints Table (Demo) */}
            <Animated.View entering={FadeInUp.duration(600).delay(900)} style={styles.sectionWrap}>
              <SectionHeader title="Recent Complaints" subtitle="Latest submissions across all departments" />
              <Card variant="glass" style={styles.tableCard}>
                <View style={styles.tableHeader}>
                  <Text style={[styles.th, { flex: 0.8 }]}>Case ID</Text>
                  <Text style={[styles.th, { flex: 1.5 }]}>Citizen</Text>
                  {isDesktop && <Text style={[styles.th, { flex: 1.5 }]}>Category</Text>}
                  <Text style={[styles.th, { flex: 1 }]}>Status</Text>
                  <Text style={[styles.th, { flex: 0.8, textAlign: 'right' }]}>Action</Text>
                </View>
                {[ 
                  { id: 'NY-8821', citizen: 'Rahul Verma', cat: 'Theft', status: 'Pending' },
                  { id: 'NY-8820', citizen: 'Anjali Sharma', cat: 'Harassment', status: 'Under Review' },
                  { id: 'NY-8819', citizen: 'Mohammad Ali', cat: 'Cyber Crime', status: 'Assigned' },
                  { id: 'NY-8818', citizen: 'Priya Patel', cat: 'Traffic', status: 'Resolved' }
                ].map((row, i) => (
                  <View key={i} style={styles.tableRow}>
                    <Text style={[styles.td, styles.tdId, { flex: 0.8 }]}>{row.id}</Text>
                    <Text style={[styles.td, { flex: 1.5 }]}>{row.citizen}</Text>
                    {isDesktop && <Text style={[styles.td, styles.tdMuted, { flex: 1.5 }]}>{row.cat}</Text>}
                    <View style={{ flex: 1 }}>
                      <View style={styles.statusChip}>
                        <Text style={styles.statusChipText}>{row.status}</Text>
                      </View>
                    </View>
                    <View style={{ flex: 0.8, alignItems: 'flex-end' }}>
                      <Ionicons name="ellipsis-horizontal" size={20} color={nyayaColors.light.textSecondary} />
                    </View>
                  </View>
                ))}
              </Card>
            </Animated.View>
          </View>

          {/* Right Column (Sidebar) */}
          <View style={styles.rightColumn}>
            {/* Quick Actions */}
            <Animated.View entering={FadeInUp.duration(600).delay(1000)} style={styles.sectionWrap}>
              <SectionHeader title="Quick Actions" />
              <Card variant="glass" style={styles.quickActionsCard}>
                <View style={styles.actionButtonWrap}>
                   <PrimaryButton label="Assign Case (Coming Soon)" icon="person-add-outline" disabled />
                </View>
                <View style={styles.actionButtonWrap}>
                   <PrimaryButton label="Update Status (Coming Soon)" icon="create-outline" disabled />
                </View>
                <View style={styles.actionButtonWrap}>
                   <PrimaryButton label="Generate Report (Coming Soon)" icon="document-text-outline" disabled />
                </View>
                <View style={styles.actionButtonWrap}>
                   <PrimaryButton label="Export Data (Coming Soon)" icon="download-outline" disabled />
                </View>
              </Card>
            </Animated.View>

            {/* Performance Panel */}
            <Animated.View entering={FadeInUp.duration(600).delay(1100)} style={styles.sectionWrap}>
              <SectionHeader title="Performance" />
              <Card variant="glass" style={styles.performanceCard}>
                <View style={styles.perfItem}>
                  <Text style={styles.perfLabel}>Avg Resolution Time</Text>
                  <Text style={styles.perfValue}>4.2 Days</Text>
                </View>
                <View style={styles.perfDivider} />
                <View style={styles.perfItem}>
                  <Text style={styles.perfLabel}>Cases Closed (Month)</Text>
                  <Text style={styles.perfValue}>128</Text>
                </View>
                <View style={styles.perfDivider} />
                <View style={styles.perfItem}>
                  <Text style={styles.perfLabel}>Citizen Satisfaction</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                     <Ionicons name="star" size={16} color={nyayaColors.light.primary} />
                     <Text style={styles.perfValue}>4.8/5</Text>
                  </View>
                </View>
              </Card>
            </Animated.View>
            
            {/* Analytics Placeholder */}
            <Animated.View entering={FadeInUp.duration(600).delay(1200)} style={styles.sectionWrap}>
              <SectionHeader title="Analytics" />
              <Card variant="glass" style={styles.analyticsCard}>
                 <Ionicons name="bar-chart-outline" size={48} color={nyayaColors.light.primarySoft} />
                 <Text style={styles.analyticsTitle}>Resolution Trends</Text>
                 <Text style={styles.analyticsDesc}>Interactive charts will be available in the final production release.</Text>
              </Card>
            </Animated.View>
          </View>
        </View>

        {/* Prototype Banner */}
        <Animated.View entering={FadeInUp.duration(600).delay(1300)} style={styles.prototypeBanner}>
           <Ionicons name="construct-outline" size={24} color={nyayaColors.light.primary} />
           <View style={styles.prototypeBannerTextWrap}>
             <Text style={styles.prototypeBannerTitle}>Officer Workflow Module</Text>
             <Text style={styles.prototypeBannerDesc}>
               This dashboard demonstrates the planned officer interface. Advanced workflow automation, live assignment, notifications, and analytics will be available in the production version.
             </Text>
           </View>
        </Animated.View>

      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: nyayaSpacing.xxxl,
    paddingHorizontal: nyayaSpacing.md,
  },
  appBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: nyayaSpacing.md,
    marginTop: nyayaSpacing.sm,
  },
  appBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: nyayaSpacing.md,
  },
  officerBadge: {
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: nyayaRadius.sm,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.4)',
  },
  officerBadgeText: {
    color: nyayaColors.light.primary,
    fontSize: 10,
    fontFamily: nyayaTypography.fontFamily.bold,
    letterSpacing: 1,
  },
  appBarRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: nyayaSpacing.lg,
  },
  notificationIcon: {
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: 0,
    right: 2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: nyayaColors.light.danger,
    borderWidth: 1,
    borderColor: '#0B132B',
  },
  avatarWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: nyayaColors.light.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...nyayaShadows.floating,
  },
  avatarText: {
    color: '#0B132B',
    fontSize: nyayaTypography.size.sm,
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  heroSection: {
    marginTop: nyayaSpacing.xl,
    marginBottom: nyayaSpacing.xl,
  },
  welcomeText: {
    color: nyayaColors.light.text,
    fontSize: 32,
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  dateText: {
    color: nyayaColors.light.primary,
    fontSize: nyayaTypography.size.md,
    fontFamily: nyayaTypography.fontFamily.medium,
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: nyayaSpacing.md,
    marginBottom: nyayaSpacing.xxl,
  },
  statsGridDesktop: {
    flexWrap: 'nowrap',
    gap: nyayaSpacing.lg,
  },
  statCardWrapper: {
    width: '48%',
  },
  statCardDesktop: {
    flex: 1,
  },
  statCard: {
    padding: nyayaSpacing.lg,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: nyayaSpacing.md,
  },
  statTitle: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    fontFamily: nyayaTypography.fontFamily.medium,
  },
  statIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    color: nyayaColors.light.text,
    fontSize: 36,
    fontFamily: nyayaTypography.fontFamily.bold,
    lineHeight: 40,
  },
  trendWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: nyayaSpacing.sm,
  },
  trendText: {
    color: nyayaColors.light.success,
    fontSize: nyayaTypography.size.xs,
    fontFamily: nyayaTypography.fontFamily.medium,
  },
  mainLayout: {
    flexDirection: 'column',
    gap: nyayaSpacing.xl,
  },
  mainLayoutDesktop: {
    flexDirection: 'row',
    gap: nyayaSpacing.xxl,
  },
  leftColumn: {
    flex: 2,
    gap: nyayaSpacing.xl,
  },
  rightColumn: {
    flex: 1,
    gap: nyayaSpacing.xl,
  },
  sectionWrap: {
    marginTop: nyayaSpacing.md,
  },
  priorityGrid: {
    flexDirection: 'column',
    gap: nyayaSpacing.md,
    marginTop: nyayaSpacing.sm,
  },
  priorityGridDesktop: {
    flexDirection: 'row',
    gap: nyayaSpacing.lg,
  },
  priorityCardWrap: {
    flex: 1,
  },
  priorityCard: {
    padding: nyayaSpacing.lg,
    borderColor: 'rgba(212, 175, 55, 0.4)',
    overflow: 'hidden',
  },
  priorityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: nyayaSpacing.md,
  },
  priorityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: nyayaColors.light.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: nyayaRadius.sm,
  },
  priorityBadgeText: {
    color: '#1C2541',
    fontSize: 10,
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  priorityTime: {
    color: nyayaColors.light.primary,
    fontSize: nyayaTypography.size.xs,
    fontFamily: nyayaTypography.fontFamily.semibold,
  },
  priorityTitle: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.lg,
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  priorityType: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    fontFamily: nyayaTypography.fontFamily.regular,
    marginTop: 2,
    marginBottom: nyayaSpacing.md,
  },
  priorityLocationWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  priorityLocation: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    fontFamily: nyayaTypography.fontFamily.medium,
  },
  tableCard: {
    padding: 0,
    overflow: 'hidden',
  },
  tableHeader: {
    flexDirection: 'row',
    padding: nyayaSpacing.lg,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderBottomWidth: 1,
    borderBottomColor: nyayaColors.light.border,
  },
  th: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.xs,
    fontFamily: nyayaTypography.fontFamily.semibold,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  tableRow: {
    flexDirection: 'row',
    padding: nyayaSpacing.lg,
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: nyayaColors.light.border,
  },
  td: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.sm,
    fontFamily: nyayaTypography.fontFamily.medium,
  },
  tdId: {
    color: nyayaColors.light.primary,
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  tdMuted: {
    color: nyayaColors.light.textSecondary,
    fontFamily: nyayaTypography.fontFamily.regular,
  },
  statusChip: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: nyayaRadius.sm,
    alignSelf: 'flex-start',
  },
  statusChipText: {
    color: nyayaColors.light.text,
    fontSize: 10,
    fontFamily: nyayaTypography.fontFamily.semibold,
  },
  quickActionsCard: {
    gap: nyayaSpacing.md,
    padding: nyayaSpacing.lg,
  },
  actionButtonWrap: {
    width: '100%',
  },
  performanceCard: {
    padding: nyayaSpacing.lg,
    gap: nyayaSpacing.md,
  },
  perfItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  perfLabel: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    fontFamily: nyayaTypography.fontFamily.medium,
  },
  perfValue: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.md,
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  perfDivider: {
    height: 1,
    backgroundColor: nyayaColors.light.border,
  },
  analyticsCard: {
    padding: nyayaSpacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 200,
  },
  analyticsTitle: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.md,
    fontFamily: nyayaTypography.fontFamily.semibold,
    marginTop: nyayaSpacing.md,
    marginBottom: 4,
  },
  analyticsDesc: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    fontFamily: nyayaTypography.fontFamily.regular,
    textAlign: 'center',
  },
  prototypeBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: nyayaSpacing.md,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
    borderRadius: nyayaRadius.lg,
    padding: nyayaSpacing.lg,
    marginTop: nyayaSpacing.xxl,
  },
  prototypeBannerTextWrap: {
    flex: 1,
    gap: 4,
  },
  prototypeBannerTitle: {
    color: nyayaColors.light.primary,
    fontSize: nyayaTypography.size.md,
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  prototypeBannerDesc: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    fontFamily: nyayaTypography.fontFamily.regular,
    lineHeight: 20,
  },
});
