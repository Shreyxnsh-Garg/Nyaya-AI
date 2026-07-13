import React from 'react';
import { StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';

import { routes } from '../constants';
import { BrandMark, PrimaryButton, Screen, SectionHeader, SelectableCard } from '../components';
import { nyayaSpacing } from '../theme/spacing';
import { useResponsiveLayout } from '../hooks';
import { useLanguage } from '../i18n/LanguageContext';
import { useAppState } from '../state/AppStateContext';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'ChooseRole'>;

export function ChooseRoleScreen({ navigation }: Props) {
  const { isDesktop } = useResponsiveLayout();
  const { t } = useLanguage();
  const { state, setProfile } = useAppState();
  const [selectedRole, setSelectedRole] = React.useState<'citizen' | 'officer' | null>(state.profile?.role || null);

  return (
    <Screen variant="immersive" centered>
      <View style={[styles.layout, isDesktop && styles.layoutDesktop]}>
        <Animated.View entering={FadeInDown.duration(800).delay(100)} style={styles.introColumn}>
          <BrandMark size={88} />
          <SectionHeader
            eyebrow="Role"
            title={t('role.title')}
            subtitle={t('role.subtitle')}
          />
        </Animated.View>

        <View style={styles.contentColumn}>
          <View style={[styles.grid, isDesktop && styles.gridDesktop]}>
            <Animated.View entering={FadeInDown.duration(600).delay(300)} style={[styles.cardItem, isDesktop && styles.cardItemDesktop]}>
              <SelectableCard
                title={t('role.citizen')}
                description={t('role.citizen.desc')}
                icon="person-outline"
                badge="Primary"
                selected={selectedRole === 'citizen'}
                footer={t('role.citizen.footer')}
                onPress={() => setSelectedRole('citizen')}
              />
            </Animated.View>
            <Animated.View entering={FadeInDown.duration(600).delay(400)} style={[styles.cardItem, isDesktop && styles.cardItemDesktop]}>
              <SelectableCard
                title={t('role.officer')}
                description={t('role.officer.desc')}
                icon="shield-checkmark-outline"
                selected={selectedRole === 'officer'}
                footer={t('role.officer.footer')}
                onPress={() => setSelectedRole('officer')}
              />
            </Animated.View>
          </View>

          <Animated.View entering={FadeIn.duration(800).delay(600)} style={styles.actions}>
            <PrimaryButton
              label={t('common.continue')}
              disabled={!selectedRole}
              accessibilityLabel={t('common.continue')}
              onPress={() => {
                if (!selectedRole) return;
                setProfile({
                  id: state.profile?.id || Date.now().toString(),
                  name: state.profile?.name || 'Citizen',
                  language: state.profile?.language || 'English',
                  phone: state.profile?.phone || '',
                  role: selectedRole,
                  accessibilitySettings: state.profile?.accessibilitySettings || {
                    largeText: false,
                    highContrast: false,
                    voiceOutput: true,
                  },
                  emergencyContacts: state.profile?.emergencyContacts || [],
                });
                if (selectedRole === 'officer') {
                  navigation.reset({ index: 0, routes: [{ name: routes.mainTabs }] });
                } else {
                  navigation.navigate(routes.welcome);
                }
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
    width: '100%',
    maxWidth: 900,
    alignSelf: 'center',
  },
  layoutDesktop: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: nyayaSpacing.xxl,
  },
  introColumn: {
    gap: nyayaSpacing.lg,
    alignItems: 'center',
  },
  contentColumn: {
    width: '100%',
    alignItems: 'center',
    gap: nyayaSpacing.xl,
  },
  grid: {
    width: '100%',
    gap: nyayaSpacing.lg,
  },
  gridDesktop: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: nyayaSpacing.xl,
  },
  cardItem: {
    width: '100%',
    height: 220,
  },
  cardItemDesktop: {
    flex: 1,
    maxWidth: 400,
  },
  actions: {
    width: '100%',
    maxWidth: 400,
  },
});