import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Animated, { FadeInDown, FadeIn, FadeInRight } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { routes } from '../constants';
import { BrandMark, Card, PrimaryButton, Screen } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import { useResponsiveLayout } from '../hooks';
import { useLanguage } from '../i18n/LanguageContext';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

function FeatureItem({ icon, title, description, index }: { icon: keyof typeof Ionicons.glyphMap, title: string, description: string, index: number }) {
  return (
    <Animated.View entering={FadeInRight.duration(600).delay(400 + index * 100)} style={styles.featureItem}>
      <View style={styles.featureIconWrap}>
        <Ionicons name={icon} size={24} color={nyayaColors.light.primary} />
      </View>
      <View style={styles.featureTextWrap}>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureDescription}>{description}</Text>
      </View>
    </Animated.View>
  );
}

function StatItem({ value, label, delay }: { value: string, label: string, delay: number }) {
  return (
    <Animated.View entering={FadeInDown.duration(600).delay(delay)} style={styles.statItem}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </Animated.View>
  );
}

export function WelcomeScreen({ navigation }: Props) {
  const { isDesktop } = useResponsiveLayout();
  const { t } = useLanguage();

  return (
    <Screen centered variant="immersive">
      <View style={[styles.layout, isDesktop && styles.layoutDesktop]}>
        
        <Animated.View entering={FadeInDown.duration(800).delay(100)} style={styles.heroColumn}>
          <BrandMark size={120} />
          <View style={styles.headerWrap}>
            <Text style={styles.title}>{t('welcome.title')}</Text>
            <Text style={styles.subtitle}>{t('welcome.subtitle')}</Text>
          </View>
          
          <View style={styles.statsRow}>
            <StatItem value="24/7" label="AI Assistance" delay={300} />
            <View style={styles.statDivider} />
            <StatItem value="100%" label="Confidential" delay={400} />
            <View style={styles.statDivider} />
            <StatItem value="14+" label="Languages" delay={500} />
          </View>
        </Animated.View>

        <View style={styles.contentColumn}>
          <Animated.View entering={FadeInDown.duration(600).delay(300)}>
            <Card variant="dark" style={styles.premiumCard}>
              <LinearGradient
                colors={['rgba(212, 175, 55, 0.08)', 'transparent']}
                style={StyleSheet.absoluteFill}
              />
              <View style={styles.featuresList}>
                <FeatureItem 
                  index={0}
                  icon="mic-outline" 
                  title={t('welcome.feature1.title')} 
                  description={t('welcome.feature1.desc')}
                />
                <View style={styles.featureDivider} />
                <FeatureItem 
                  index={1}
                  icon="sparkles-outline" 
                  title={t('welcome.feature2.title')} 
                  description={t('welcome.feature2.desc')}
                />
                <View style={styles.featureDivider} />
                <FeatureItem 
                  index={2}
                  icon="document-text-outline" 
                  title={t('welcome.feature3.title')} 
                  description={t('welcome.feature3.desc')}
                />
              </View>
            </Card>
          </Animated.View>

          <Animated.View entering={FadeIn.duration(800).delay(800)} style={styles.actions}>
            <PrimaryButton label={t('welcome.getStarted')} onPress={() => navigation.navigate(routes.mainTabs)} />
          </Animated.View>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  layout: {
    width: '100%',
    maxWidth: 1100,
    alignSelf: 'center',
    gap: nyayaSpacing.xxl,
    marginTop: -40,
  },
  layoutDesktop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 80,
  },
  heroColumn: {
    flex: 1,
    gap: nyayaSpacing.xl,
    justifyContent: 'center',
  },
  headerWrap: {
    gap: nyayaSpacing.sm,
  },
  title: {
    color: nyayaColors.light.text,
    fontSize: 48,
    lineHeight: 56,
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  subtitle: {
    color: nyayaColors.light.textSecondary,
    fontSize: 22,
    lineHeight: 32,
    fontFamily: nyayaTypography.fontFamily.regular,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: nyayaSpacing.md,
    gap: nyayaSpacing.xl,
  },
  statItem: {
    alignItems: 'flex-start',
  },
  statValue: {
    color: nyayaColors.light.primary,
    fontSize: 28,
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  statLabel: {
    color: nyayaColors.light.textSecondary,
    fontSize: 14,
    fontFamily: nyayaTypography.fontFamily.semibold,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: nyayaColors.light.border,
  },
  contentColumn: {
    flex: 1.1,
    gap: nyayaSpacing.xl,
    justifyContent: 'center',
  },
  premiumCard: {
    overflow: 'hidden',
    borderColor: 'rgba(212, 175, 55, 0.3)',
    borderWidth: 1,
    boxShadow: '0px 12px 40px rgba(11, 19, 43, 0.5)',
  },
  featuresList: {
    gap: nyayaSpacing.lg,
    paddingVertical: nyayaSpacing.md,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: nyayaSpacing.lg,
  },
  featureIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
  },
  featureTextWrap: {
    flex: 1,
    gap: 6,
    justifyContent: 'center',
    minHeight: 56,
  },
  featureTitle: {
    color: nyayaColors.light.text,
    fontSize: 20,
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  featureDescription: {
    color: nyayaColors.light.textSecondary,
    fontSize: 16,
    lineHeight: 24,
    fontFamily: nyayaTypography.fontFamily.regular,
  },
  featureDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
    marginLeft: 56 + nyayaSpacing.lg,
  },
  actions: {
    width: '100%',
  },
});