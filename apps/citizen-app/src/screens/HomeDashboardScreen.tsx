import React from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { routes } from '../constants';
import { ActionTile, BrandMark, Card, PrimaryButton, Screen, SectionHeader, StatusBadge } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import type { MainTabParamList } from '../types';
import { useResponsiveLayout } from '../hooks';
import { useLanguage } from '../i18n/LanguageContext';
import { useAppState } from '../state/AppStateContext';

type Props = BottomTabScreenProps<MainTabParamList, 'HomeDashboard'>;

export function HomeDashboardScreen({ navigation }: Props) {
  const { isDesktop } = useResponsiveLayout();
  const { t } = useLanguage();
  const { state, setActiveComplaint } = useAppState();

  const activeCases = state.cases.filter(c => c.status !== 'Closed');
  const recentCases = [...activeCases].sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 3);

  const startNewComplaint = () => {
    setActiveComplaint({
      id: Date.now().toString(),
      title: 'New Legal Query',
      description: '',
      status: 'Draft',
      evidence: [],
      messages: [],
      createdAt: Date.now(),
      updatedAt: Date.now()
    });
    navigation.getParent()?.navigate(routes.aiConversation as never);
  };

  return (
    <Screen variant="dashboard" hideBackButton>
      <View style={styles.layout}>
        {/* Top App Bar */}
        <Animated.View entering={FadeInDown.duration(600)} style={styles.appBar}>
          <View style={styles.appBarLeft}>
            <BrandMark size={40} showWordmark={true} />
          </View>
          <View style={styles.appBarRight}>
            <Pressable style={styles.iconButton} onPress={() => navigation.navigate(routes.profile)}>
              <Ionicons name="person-circle-outline" size={28} color={nyayaColors.light.text} />
            </Pressable>
          </View>
        </Animated.View>

        {/* Hero Section */}
        <Animated.View entering={FadeInDown.duration(800).delay(100)}>
          <View style={styles.heroPanel}>
            <LinearGradient
              colors={['rgba(212, 175, 55, 0.15)', 'transparent']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.heroTopRow}>
              <View>
                <Text style={styles.eyebrow}>Nyaya AI</Text>
                <Text style={styles.heroTitle}>{t('home.hero.title')}</Text>
              </View>
              {activeCases.length > 0 && (
                <StatusBadge 
                  label={t(activeCases.length > 1 ? 'home.activeCasesCountPlural' : 'home.activeCasesCount', { count: activeCases.length.toString() })} 
                  variant="warning" 
                />
              )}
            </View>

            <Text style={styles.heroCopy}>
              {t('home.hero.subtitle')}
            </Text>

            <View style={styles.heroActions}>
              <PrimaryButton 
                label={t('home.startLegalHelp')} 
                icon="mic-outline"
                onPress={startNewComplaint} 
              />
            </View>
          </View>
        </Animated.View>

        {state.profile?.role === 'officer' ? (
          <Animated.View entering={FadeInDown.duration(600).delay(200)} style={styles.officerDashboard}>
             <Text style={styles.heroTitle}>Officer Dashboard</Text>
             <Text style={styles.heroCopy}>Switch back to Citizen in your Profile to resume.</Text>
          </Animated.View>
        ) : (
          <View style={[styles.contentGrid, isDesktop && styles.contentGridDesktop]}>
            <Animated.View entering={FadeInDown.duration(600).delay(200)} style={[styles.cardItem, isDesktop && styles.cardItemDesktop]}>
              <Card style={{ flex: 1 }}>
                <SectionHeader eyebrow={t('home.quickActions')} title={t('home.quickActions')} subtitle={t('home.quickActions.subtitle')} />
                <View style={[styles.quickGrid, isDesktop && styles.quickGridDesktop]}>
                  <View style={isDesktop ? styles.tileWrapperDesktop : styles.tileWrapper}><ActionTile title={t('home.fileComplaint')} subtitle={t('home.fileComplaint.subtitle')} icon="document-text-outline" onPress={startNewComplaint} /></View>
                  <View style={isDesktop ? styles.tileWrapperDesktop : styles.tileWrapper}><ActionTile title={t('home.trackCases')} subtitle={t('home.trackCases.subtitle')} icon="folder-open-outline" onPress={() => navigation.navigate(routes.trackCase)} /></View>
                  <View style={isDesktop ? styles.tileWrapperDesktop : styles.tileWrapper}><ActionTile title={t('home.knowYourRights')} subtitle={t('home.knowYourRights.subtitle')} icon="book-outline" onPress={() => navigation.navigate(routes.profile)} /></View>
                  <View style={isDesktop ? styles.tileWrapperDesktop : styles.tileWrapper}><ActionTile title={t('home.emergencyHelp')} subtitle={t('home.emergencyHelp.subtitle')} icon="call-outline" disabled /></View>
                </View>
              </Card>
            </Animated.View>

            <Animated.View entering={FadeInDown.duration(600).delay(300)} style={[styles.cardItem, isDesktop && styles.cardItemDesktop]}>
              <Card style={{ flex: 1 }}>
                <SectionHeader eyebrow={t('home.recentCases')} title={t('home.latestUpdates')} subtitle={t('home.latestUpdates.subtitle')} />
                <View style={styles.activityList}>
                  {recentCases.length === 0 ? (
                    <View style={styles.activityItem}>
                      <Text style={styles.activityTitle}>{t('home.noActiveCases')}</Text>
                      <Text style={styles.activityCopy}>{t('home.noActiveCases.subtitle')}</Text>
                    </View>
                  ) : (
                    recentCases.map(caseItem => (
                      <View key={caseItem.id} style={styles.activityItem}>
                        <View style={styles.activityHeader}>
                          <Text style={styles.activityTitle}>{caseItem.title}</Text>
                          <StatusBadge label={caseItem.status} variant={caseItem.status === 'Closed' || caseItem.status === 'Resolved' ? 'success' : 'info'} />
                        </View>
                        <Text style={styles.activityCopy}>{t('home.category', { category: caseItem.category || t('home.notAvailable') })}</Text>
                      </View>
                    ))
                  )}
                </View>
              </Card>
            </Animated.View>
          </View>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  layout: {
    gap: nyayaSpacing.xxl, // increased spacing between hero card and content
    paddingBottom: nyayaSpacing.xxl,
  },
  appBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: nyayaSpacing.md,
    paddingHorizontal: nyayaSpacing.sm,
  },
  appBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  appBarRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: nyayaSpacing.md,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  heroPanel: {
    borderRadius: 28,
    padding: nyayaSpacing.xl,
    backgroundColor: nyayaColors.light.surface,
    borderWidth: 1,
    borderColor: nyayaColors.light.border,
    overflow: 'hidden',
    boxShadow: '0px 8px 32px rgba(11, 19, 43, 0.4)',
    elevation: 8,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: nyayaSpacing.md,
    zIndex: 2,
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
    marginTop: 6,
    color: nyayaColors.light.textOnDark,
    fontSize: 32,
    lineHeight: 40,
    fontFamily: nyayaTypography.fontFamily.bold,
    fontWeight: nyayaTypography.weight.bold,
  },
  heroCopy: {
    marginTop: nyayaSpacing.lg,
    color: nyayaColors.light.textOnDarkSecondary,
    fontSize: nyayaTypography.size.lg,
    lineHeight: nyayaTypography.lineHeight.xl,
    maxWidth: 600,
    fontFamily: nyayaTypography.fontFamily.regular,
    zIndex: 2,
  },
  heroActions: {
    marginTop: nyayaSpacing.xl,
    alignItems: 'flex-start',
    zIndex: 2,
  },
  contentGrid: {
    gap: nyayaSpacing.xl, // increased spacing between Quick Actions and Latest Updates on mobile
  },
  contentGridDesktop: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: nyayaSpacing.xl, // add gap for desktop
  },
  cardItem: {
    width: '100%',
  },
  cardItemDesktop: {
    flex: 1, // Let flex box handle proportion instead of fixed basis
    minWidth: 320, // ensure they don't get too compressed
  },
  quickGrid: {
    gap: nyayaSpacing.md,
  },
  quickGridDesktop: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tileWrapper: {
    width: '100%',
  },
  tileWrapperDesktop: {
    width: '48%', // Ensure they sit side by side
  },
  activityList: {
    gap: nyayaSpacing.md,
  },
  officerDashboard: {
    padding: nyayaSpacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 200,
  },
  activityItem: {
    paddingVertical: nyayaSpacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: nyayaColors.light.border,
  },
  activityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  activityTitle: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.md,
    lineHeight: nyayaTypography.lineHeight.md,
    fontFamily: nyayaTypography.fontFamily.semibold,
    fontWeight: nyayaTypography.weight.semibold,
  },
  activityCopy: {
    marginTop: 6,
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    lineHeight: nyayaTypography.lineHeight.sm,
    fontFamily: nyayaTypography.fontFamily.regular,
  },
});