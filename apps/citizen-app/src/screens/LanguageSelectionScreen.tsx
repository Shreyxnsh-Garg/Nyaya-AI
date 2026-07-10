import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { routes } from '../constants';
import { BrandMark, Card, PrimaryButton, Screen, SectionHeader, SelectableCard, VoiceOrb } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import { useResponsiveLayout } from '../hooks';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'LanguageSelection'>;

export function LanguageSelectionScreen({ navigation }: Props) {
  const { isDesktop, isTablet } = useResponsiveLayout();
  const [selectedLanguage, setSelectedLanguage] = React.useState<string | null>(null);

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
  ];

  return (
    <Screen variant="immersive">
      <View style={[styles.layout, isDesktop && styles.layoutDesktop]}>
        <View style={styles.introColumn}>
          <BrandMark size={88} />
          <SectionHeader
            eyebrow="Language"
            title="Choose your language"
            subtitle="Select the language that feels most natural before continuing."
          />
          <Card variant="dark">
            <View style={styles.voicePanel}>
              <VoiceOrb label="Speak your preferred language" active />
              <Text style={styles.voiceTitle}>Speak your preferred language</Text>
              <Text style={styles.voiceCopy}>
                Voice recognition is not active yet. Pick a language below to continue.
              </Text>
            </View>
          </Card>
        </View>

        <View style={styles.selectionColumn}>
          <View style={[styles.grid, isTablet && styles.gridTablet]}>
            {languages.map((language) => (
              <View key={language} style={[styles.cardItem, isTablet && styles.cardItemTablet]}>
                <SelectableCard
                  title={language}
                  description={language}
                  icon="language-outline"
                  selected={selectedLanguage === language}
                  onPress={() => setSelectedLanguage(language)}
                  footer="Tap to select"
                />
              </View>
            ))}
          </View>

          <View style={styles.actions}>
            <PrimaryButton
              label="Continue"
              disabled={!selectedLanguage}
              accessibilityLabel="Continue after selecting a language"
              onPress={() => {
                if (!selectedLanguage) {
                  return;
                }

                navigation.navigate(routes.chooseRole);
              }}
            />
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
    gap: nyayaSpacing.md,
  },
  gridTablet: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cardItem: {
    width: '100%',
  },
  cardItemTablet: {
    flexBasis: '48%',
  },
  actions: {
    marginTop: nyayaSpacing.sm,
  },
});