import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

import { routes } from '../constants';
import { BrandMark, Card, PrimaryButton, Screen } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import { useResponsiveLayout } from '../hooks';
import { useLanguage } from '../i18n/LanguageContext';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

function FeatureItem({ icon, title, description }: { icon: keyof typeof Ionicons.glyphMap, title: string, description: string }) {
  return (
    <View style={styles.featureItem}>
      <View style={styles.featureIconWrap}>
        <Ionicons name={icon} size={24} color={nyayaColors.light.primary} />
      </View>
      <View style={styles.featureTextWrap}>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureDescription}>{description}</Text>
      </View>
    </View>
  );
}

export function WelcomeScreen({ navigation }: Props) {
  const { isDesktop } = useResponsiveLayout();
  const { t } = useLanguage();

  return (
    <Screen centered variant="immersive">
      <View style={[styles.layout, isDesktop && styles.layoutDesktop]}>
        <Animated.View entering={FadeInDown.duration(800).delay(100)} style={styles.heroColumn}>
          <BrandMark size={104} />
          <View style={styles.headerWrap}>
            <Text style={styles.title}>{t('welcome.title')}</Text>
            <Text style={styles.subtitle}>{t('welcome.subtitle')}</Text>
          </View>
        </Animated.View>

        <View style={styles.contentColumn}>
          <Animated.View entering={FadeInDown.duration(600).delay(300)}>
            <Card variant="dark">
              <View style={styles.featuresList}>
                <FeatureItem 
                  icon="mic-outline" 
                  title={t('welcome.feature1.title')} 
                  description={t('welcome.feature1.desc')}
                />
                <FeatureItem 
                  icon="sparkles-outline" 
                  title={t('welcome.feature2.title')} 
                  description={t('welcome.feature2.desc')}
                />
                <FeatureItem 
                  icon="document-text-outline" 
                  title={t('welcome.feature3.title')} 
                  description={t('welcome.feature3.desc')}
                />
              </View>
            </Card>
          </Animated.View>

          <Animated.View entering={FadeIn.duration(800).delay(600)} style={styles.actions}>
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
    maxWidth: 1000,
    alignSelf: 'center',
    gap: nyayaSpacing.xl,
    marginTop: -40, // Move content slightly upward
  },
  layoutDesktop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: nyayaSpacing.xxl + 24, // better spacing between logo and card on desktop
  },
  heroColumn: {
    flex: 1,
    gap: nyayaSpacing.lg,
    justifyContent: 'center',
  },
  headerWrap: {
    gap: nyayaSpacing.sm,
  },
  title: {
    color: nyayaColors.light.text,
    fontSize: 40,
    lineHeight: 48,
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  subtitle: {
    color: nyayaColors.light.textSecondary,
    fontSize: 20,
    lineHeight: 28,
    fontFamily: nyayaTypography.fontFamily.regular,
  },
  contentColumn: {
    flex: 1,
    gap: nyayaSpacing.xl,
    justifyContent: 'center',
  },
  featuresList: {
    gap: nyayaSpacing.lg + 8, // increase spacing consistency
    paddingVertical: nyayaSpacing.xl, // make feature card slightly taller
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: nyayaSpacing.lg, // improve spacing between icon and text
  },
  featureIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: nyayaColors.light.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureTextWrap: {
    flex: 1,
    gap: 4,
  },
  featureTitle: {
    color: nyayaColors.light.text,
    fontSize: 18,
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  featureDescription: {
    color: nyayaColors.light.textSecondary,
    fontSize: 15,
    lineHeight: 22,
    fontFamily: nyayaTypography.fontFamily.regular,
  },
  actions: {
    width: '100%',
  },
});