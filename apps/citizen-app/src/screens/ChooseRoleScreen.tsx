import React from 'react';
import { StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { routes } from '../constants';
import { BrandMark, PrimaryButton, Screen, SectionHeader, SelectableCard } from '../components';
import { nyayaSpacing } from '../theme/spacing';
import { useResponsiveLayout } from '../hooks';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'ChooseRole'>;

export function ChooseRoleScreen({ navigation }: Props) {
  const { isDesktop } = useResponsiveLayout();
  const [selectedRole, setSelectedRole] = React.useState<'citizen' | 'officer' | null>(null);

  return (
    <Screen variant="immersive">
      <View style={[styles.layout, isDesktop && styles.layoutDesktop]}>
        <View style={styles.introColumn}>
          <BrandMark size={88} />
          <SectionHeader
            eyebrow="Role"
            title="Who are you?"
            subtitle="Choose a mode that matches how you plan to use Nyaya AI."
          />
        </View>

        <View style={[styles.grid, isDesktop && styles.gridDesktop]}>
          <View style={[styles.cardItem, isDesktop && styles.cardItemDesktop]}>
            <SelectableCard
              title="Citizen"
              description="Report an issue, understand your rights, and track the progress of your case."
              icon="person-outline"
              badge="Primary"
              selected={selectedRole === 'citizen'}
              footer="Ideal for people seeking legal support"
              onPress={() => setSelectedRole('citizen')}
            />
          </View>
          <View style={[styles.cardItem, isDesktop && styles.cardItemDesktop]}>
            <SelectableCard
              title="Legal Aid Officer"
              description="Review incoming matters, guide citizens, and coordinate support workflows."
              icon="shield-checkmark-outline"
              selected={selectedRole === 'officer'}
              footer="For officers and support centers"
              onPress={() => setSelectedRole('officer')}
            />
          </View>
        </View>

        <View style={styles.actions}>
          <PrimaryButton
            label="Continue"
            disabled={!selectedRole}
            accessibilityLabel="Continue after selecting a role"
            onPress={() => {
              if (!selectedRole) {
                return;
              }

              navigation.navigate(routes.welcome);
            }}
          />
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
    flex: 0.82,
    gap: nyayaSpacing.lg,
  },
  grid: {
    flex: 1.18,
    gap: nyayaSpacing.lg,
  },
  gridDesktop: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cardItem: {
    width: '100%',
  },
  cardItemDesktop: {
    flexBasis: '48%',
  },
  actions: {
    marginTop: nyayaSpacing.xs,
  },
});