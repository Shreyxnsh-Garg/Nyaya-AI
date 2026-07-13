import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';

import { routes } from '../constants';
import { BrandMark, Card, PrimaryButton, Screen, SectionHeader, SelectableCard, VoiceOrb } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import { useResponsiveLayout } from '../hooks';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageCode } from '../i18n/translations';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'LanguageSelection'>;

export function LanguageSelectionScreen({ navigation }: Props) {
  const { isDesktop, isTablet } = useResponsiveLayout();
  const { setLanguage, t } = useLanguage();
  const [selectedLanguage, setSelectedLanguage] = React.useState<LanguageCode | null>(null);

  const languages = [
    'English',
    'हिन्दी',
    'मराठी',
    'ગુજરાતી',
    'বাংলা',
    'தமிழ்',
    'తెలుగు',
    'ಕನ್ನಡ',
    'മലയാളം',
    'ਪੰਜਾਬੀ',
    'অসমীয়া',
    'ଓଡ଼ିଆ',
    'اردو',
  ] as LanguageCode[];

  return (
    <Screen variant="immersive">
      <View style={[styles.layout, isDesktop && styles.layoutDesktop]}>
        <Animated.View entering={FadeInDown.duration(800).delay(100)} style={styles.introColumn}>
          <BrandMark size={88} />
          <SectionHeader
            eyebrow="Language"
            title={t('language.title')}
            subtitle={t('language.subtitle')}
          />
          <Card variant="dark">
            <View style={styles.voicePanel}>
              <VoiceOrb label={t('language.voice.label')} active />
              <Text style={styles.voiceTitle}>{t('language.voice.label')}</Text>
              <Text style={styles.voiceCopy}>
                {t('language.voice.copy')}
              </Text>
            </View>
          </Card>
        </Animated.View>

        <View style={styles.selectionColumn}>
          <View style={[styles.grid, isTablet && styles.gridTablet]}>
            {languages.map((language, index) => (
              <Animated.View 
                key={language} 
                entering={FadeInDown.duration(600).delay(200 + index * 50)}
                style={[styles.cardItem, isTablet && styles.cardItemTablet]}
              >
                <SelectableCard
                  title={language}
                  description="Language"
                  icon="language-outline"
                  selected={selectedLanguage === language}
                  onPress={() => {
                    setSelectedLanguage(language);
                    setLanguage(language);
                  }}
                />
              </Animated.View>
            ))}
          </View>

          <Animated.View entering={FadeIn.duration(800).delay(800)} style={styles.actions}>
            <PrimaryButton
              label={t('common.continue')}
              disabled={!selectedLanguage}
              accessibilityLabel={t('common.continue')}
              onPress={() => {
                navigation.navigate(routes.chooseRole);
              }}
            />
          </Animated.View>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  layout: {
    gap: nyayaSpacing.xl,
  },
  layoutDesktop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  introColumn: {
    flex: 0.92,
    gap: nyayaSpacing.lg,
  },
  selectionColumn: {
    flex: 1.08,
    gap: nyayaSpacing.lg,
  },
  voicePanel: {
    gap: nyayaSpacing.md,
    alignItems: 'center',
    paddingVertical: nyayaSpacing.sm,
  },
  voiceTitle: {
    color: nyayaColors.light.textOnDark,
    fontSize: nyayaTypography.size.xl,
    lineHeight: nyayaTypography.lineHeight.xl,
    textAlign: 'center',
    fontFamily: nyayaTypography.fontFamily.bold,
    fontWeight: nyayaTypography.weight.bold,
  },
  voiceCopy: {
    color: nyayaColors.light.textOnDarkSecondary,
    fontSize: nyayaTypography.size.md,
    lineHeight: nyayaTypography.lineHeight.lg,
    textAlign: 'center',
    fontFamily: nyayaTypography.fontFamily.regular,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: nyayaSpacing.md,
  },
  gridTablet: {
    // handled by flex-wrap in base grid
  },
  cardItem: {
    width: '48%', // two columns on mobile
    minWidth: 140,
  },
  cardItemTablet: {
    width: '31%', // three columns on tablet/desktop
  },
  actions: {
    marginTop: nyayaSpacing.lg,
    width: '100%',
  },
});