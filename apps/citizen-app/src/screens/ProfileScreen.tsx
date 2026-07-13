import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Pressable, Platform, Switch, TextInput, Modal, Alert } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp, FadeInDown, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { routes } from '../constants';
import { Screen, SectionHeader, PrimaryButton, Card } from '../components';
import { LinearGradient } from 'expo-linear-gradient';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import { nyayaRadius } from '../theme/radius';
import { useLanguage } from '../i18n/LanguageContext';
import { useAppState } from '../state/AppStateContext';

type SettingsItemProps = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  isLast?: boolean;
  rightElement?: React.ReactNode;
};

function SettingsItem({ icon, title, subtitle, onPress, isLast, rightElement }: SettingsItemProps) {
  const [isHovered, setIsHovered] = useState(false);
  const scale = useSharedValue(1);

  const handlePressIn = () => { scale.value = withTiming(0.98, { duration: 100 }); };
  const handlePressOut = () => { scale.value = withTiming(1, { duration: 100 }); };
  
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    backgroundColor: isHovered ? 'rgba(255,255,255,0.05)' : 'transparent',
  }));

  const content = (
    <Animated.View style={[styles.itemContainer, animatedStyle]}>
      <View style={styles.itemIconWrap}>
        <Ionicons name={icon} size={22} color={nyayaColors.light.primary} />
      </View>
      <View style={[styles.itemContent, !isLast && styles.itemBorder]}>
        <View style={styles.itemTextWrap}>
          <Text style={styles.itemTitle}>{title}</Text>
          {subtitle ? <Text style={styles.itemSubtitle}>{subtitle}</Text> : null}
        </View>
        <View style={styles.itemRight}>
          {rightElement ? rightElement : (
            onPress ? <Ionicons name="chevron-forward" size={20} color={nyayaColors.light.textSecondary} /> : null
          )}
        </View>
      </View>
    </Animated.View>
  );

  return (
    <View>
      {onPress ? (
        <Pressable
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          // @ts-ignore
          onHoverIn={Platform.OS === 'web' ? () => setIsHovered(true) : undefined}
          onHoverOut={Platform.OS === 'web' ? () => setIsHovered(false) : undefined}
        >
          {content}
        </Pressable>
      ) : (
        content
      )}
    </View>
  );
}

function AnimatedModalOption({ label, isActive, onPress }: { label: string, isActive: boolean, onPress: () => void }) {
  const [isHovered, setIsHovered] = useState(false);
  const scale = useSharedValue(1);

  const handlePressIn = () => { scale.value = withTiming(0.98, { duration: 100 }); };
  const handlePressOut = () => { scale.value = withTiming(isHovered ? 1.02 : 1, { duration: 100 }); };
  
  React.useEffect(() => {
    scale.value = withTiming(isHovered ? 1.02 : 1, { duration: 200 });
  }, [isHovered]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    backgroundColor: isHovered ? 'rgba(212, 175, 55, 0.08)' : 'transparent',
    shadowColor: nyayaColors.light.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: withTiming(isHovered ? 0.2 : 0, { duration: 200 }),
    shadowRadius: 8,
    elevation: isHovered ? 4 : 0,
  }));

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      /* @ts-ignore */
      onHoverIn={Platform.OS === 'web' ? () => setIsHovered(true) : undefined}
      onHoverOut={Platform.OS === 'web' ? () => setIsHovered(false) : undefined}
      style={{ width: '100%', marginBottom: 4 }}
    >
      <Animated.View style={[styles.modalOption, animatedStyle, { borderBottomWidth: 0, borderRadius: nyayaRadius.md }]}>
        <Text style={[styles.modalOptionText, isActive && styles.modalOptionActive]}>{label}</Text>
      </Animated.View>
    </Pressable>
  );
}

export function ProfileScreen({ navigation }: any) {
  const { language, setLanguage, t } = useLanguage();
  const { state, updateProfile } = useAppState();

  const profile = state.profile;
  const darkMode = profile?.accessibilitySettings?.highContrast ?? false;
  const largeText = profile?.accessibilitySettings?.largeText ?? false;
  const voiceOutput = profile?.accessibilitySettings?.voiceOutput ?? true;
  const currentRole = profile?.role ?? 'citizen';

  const [activeModal, setActiveModal] = useState<'role' | 'language' | 'privacy' | 'emergency' | 'personal' | null>(null);

  // Personal Info State
  const [personalName, setPersonalName] = useState(profile?.name || '');
  const [personalPhone, setPersonalPhone] = useState(profile?.phone || '');
  const [personalEmail, setPersonalEmail] = useState(profile?.email || '');
  const [personalAddress, setPersonalAddress] = useState(profile?.address || '');

  // Emergency Contact State
  const firstEmergency = profile?.emergencyContacts?.[0] as any;
  const defaultName = typeof firstEmergency === 'object' ? firstEmergency.name : '';
  const defaultRel = typeof firstEmergency === 'object' ? firstEmergency.relationship : '';
  const defaultPhone = typeof firstEmergency === 'object' ? firstEmergency.phone : (typeof firstEmergency === 'string' ? firstEmergency : '');
  const defaultAltPhone = typeof firstEmergency === 'object' ? firstEmergency.alternatePhone : '';

  const [emergencyName, setEmergencyName] = useState(defaultName || '');
  const [emergencyRelationship, setEmergencyRelationship] = useState(defaultRel || '');
  const [emergencyPhone, setEmergencyPhone] = useState(defaultPhone || '');
  const [emergencyAltPhone, setEmergencyAltPhone] = useState(defaultAltPhone || '');
  const [showRelationshipPicker, setShowRelationshipPicker] = useState(false);

  const setDarkMode = (val: boolean) => updateProfile({ accessibilitySettings: { ...profile?.accessibilitySettings, highContrast: val } as any });
  const setLargeText = (val: boolean) => updateProfile({ accessibilitySettings: { ...profile?.accessibilitySettings, largeText: val } as any });
  const setVoiceOutput = (val: boolean) => updateProfile({ accessibilitySettings: { ...profile?.accessibilitySettings, voiceOutput: val } as any });

  const renderModalContent = () => {
    if (activeModal === 'language') {
      const languages = ['English', 'हिन्दी', 'मराठी', 'ગુજરાતી', 'বাংলা', 'தமிழ்', 'తెలుగు', 'ಕನ್ನಡ', 'മലയാളം', 'ਪੰਜਾਬੀ', 'অসমীয়া', 'ଓଡ଼ିଆ', 'اردو'];
      return (
        <View style={styles.modalInner}>
          <Text style={styles.modalTitle}>Select Language</Text>
          <ScrollView style={{maxHeight: 300, width: '100%', marginBottom: 20}}>
            {languages.map((l) => (
              <AnimatedModalOption 
                key={l}
                label={l} 
                isActive={language === l} 
                onPress={() => { setLanguage(l as any); setActiveModal(null); }} 
              />
            ))}
          </ScrollView>
          <View style={{ width: '100%' }}>
            <PrimaryButton label="Cancel" onPress={() => setActiveModal(null)} />
          </View>
        </View>
      );
    }

    if (activeModal === 'personal') {
      return (
        <View style={styles.modalInner}>
          <Text style={styles.modalTitle}>Personal Information</Text>
          <ScrollView style={{width: '100%', maxHeight: 400, marginBottom: 20}}>
            <TextInput style={[styles.textInput, { marginBottom: 10 }]} placeholder="Full Name" placeholderTextColor={nyayaColors.light.textSecondary} value={personalName} onChangeText={setPersonalName} />
            <TextInput style={[styles.textInput, { marginBottom: 10 }]} placeholder="Phone Number" placeholderTextColor={nyayaColors.light.textSecondary} value={personalPhone} onChangeText={setPersonalPhone} keyboardType="phone-pad" />
            <TextInput style={[styles.textInput, { marginBottom: 10 }]} placeholder="Email Address" placeholderTextColor={nyayaColors.light.textSecondary} value={personalEmail} onChangeText={setPersonalEmail} keyboardType="email-address" autoCapitalize="none" />
            <TextInput style={[styles.textInput, { marginBottom: 10, minHeight: 80, textAlignVertical: 'top' }]} placeholder="Residential Address" placeholderTextColor={nyayaColors.light.textSecondary} value={personalAddress} onChangeText={setPersonalAddress} multiline />
          </ScrollView>
          <View style={{ width: '100%', gap: 10 }}>
            <PrimaryButton label="Save Details" onPress={() => { updateProfile({ name: personalName, phone: personalPhone, email: personalEmail, address: personalAddress }); setActiveModal(null); }} />
            <PrimaryButton label="Cancel" onPress={() => setActiveModal(null)} />
          </View>
        </View>
      );
    }

    if (activeModal === 'emergency') {
      if (showRelationshipPicker) {
        const relationships = ['Father', 'Mother', 'Brother', 'Sister', 'Guardian', 'Friend', 'Husband', 'Wife', 'Other'];
        return (
          <View style={styles.modalInner}>
            <Text style={styles.modalTitle}>Select Relationship</Text>
            <ScrollView style={{maxHeight: 300, width: '100%', marginBottom: 20}}>
              {relationships.map((r) => (
                <Pressable key={r} style={styles.modalOption} onPress={() => { setEmergencyRelationship(r); setShowRelationshipPicker(false); }}>
                  <Text style={[styles.modalOptionText, emergencyRelationship === r && styles.modalOptionActive]}>{r}</Text>
                </Pressable>
              ))}
            </ScrollView>
            <PrimaryButton label="Back" onPress={() => setShowRelationshipPicker(false)} />
          </View>
        );
      }

      return (
        <View style={styles.modalInner}>
          <Text style={styles.modalTitle}>Emergency Contact</Text>
          <ScrollView style={{width: '100%', maxHeight: 400, marginBottom: 20}}>
            <TextInput style={[styles.textInput, { marginBottom: 10 }]} placeholder="Contact Name" placeholderTextColor={nyayaColors.light.textSecondary} value={emergencyName} onChangeText={setEmergencyName} />
            
            <Pressable style={[styles.textInput, { marginBottom: 10, justifyContent: 'center' }]} onPress={() => setShowRelationshipPicker(true)}>
              <Text style={{ color: emergencyRelationship ? nyayaColors.light.text : nyayaColors.light.textSecondary, fontSize: nyayaTypography.size.md, fontFamily: nyayaTypography.fontFamily.regular }}>
                {emergencyRelationship || 'Select Relationship'}
              </Text>
            </Pressable>

            <TextInput style={[styles.textInput, { marginBottom: 10 }]} placeholder="Phone Number" placeholderTextColor={nyayaColors.light.textSecondary} value={emergencyPhone} onChangeText={setEmergencyPhone} keyboardType="phone-pad" />
            <TextInput style={[styles.textInput, { marginBottom: 10 }]} placeholder="Alternate Phone (Optional)" placeholderTextColor={nyayaColors.light.textSecondary} value={emergencyAltPhone} onChangeText={setEmergencyAltPhone} keyboardType="phone-pad" />
          </ScrollView>

          <View style={{ width: '100%', gap: 10 }}>
            <PrimaryButton label="Save Contact" onPress={() => {
              if (!emergencyName || !emergencyPhone || !emergencyRelationship) {
                 Alert.alert('Missing Info', 'Please provide name, relationship, and phone number.');
                 return;
              }
              updateProfile({ 
                emergencyContacts: [{ 
                  id: Date.now().toString(), 
                  name: emergencyName, 
                  relationship: emergencyRelationship, 
                  phone: emergencyPhone, 
                  alternatePhone: emergencyAltPhone 
                }] 
              } as any);
              setActiveModal(null);
            }} />
            <PrimaryButton label="Cancel" onPress={() => setActiveModal(null)} />
          </View>
        </View>
      );
    }

    if (activeModal === 'privacy') {
      return (
        <View style={styles.modalInner}>
          <Text style={styles.modalTitle}>Privacy Policy</Text>
          <Text style={styles.modalText}>
            Nyaya AI is committed to protecting your privacy and ensuring the security of your data. Your information is encrypted and only shared with authorized legal aid officers.
          </Text>
          <PrimaryButton label="Close" onPress={() => setActiveModal(null)} />
        </View>
      );
    }

    return null;
  };

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <SectionHeader title={t('profile.title')} subtitle={t('profile.subtitle')} />
        
        {/* Animated Profile Card */}
        <Animated.View entering={FadeInUp.duration(600).delay(50)}>
          <Card variant="glass" style={styles.profileHeaderCard}>
            <View style={styles.profileAvatarContainer}>
              <LinearGradient
                colors={['#D4AF37', '#C29E2E']}
                style={styles.profileAvatarGlow}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              />
              <View style={styles.profileAvatar}>
                <Text style={styles.profileInitials}>
                  {profile?.name ? profile.name.substring(0, 2).toUpperCase() : 'CT'}
                </Text>
              </View>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{profile?.name || 'Citizen'}</Text>
              <Text style={styles.profileRole}>{currentRole === 'officer' ? 'Legal Aid Officer' : 'Verified Citizen'}</Text>
            </View>
            
            <View style={styles.profileStatsRow}>
              <View style={styles.profileStat}>
                <Text style={styles.statValue}>{state.cases.length}</Text>
                <Text style={styles.statLabel}>Active Cases</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.profileStat}>
                <Text style={styles.statValue}>{state.drafts.length}</Text>
                <Text style={styles.statLabel}>Drafts</Text>
              </View>
            </View>
          </Card>
        </Animated.View>
        
        <Animated.View entering={FadeInUp.duration(500).delay(150)} style={styles.group}>
          <Text style={styles.groupTitle}>Active Role</Text>
          <View style={styles.groupCard}>
            <SettingsItem 
              icon={currentRole === 'officer' ? 'shield-checkmark-outline' : 'person-outline'} 
              title={currentRole === 'officer' ? 'Legal Aid Officer' : 'Citizen'} 
              subtitle="Tap to switch roles" 
              isLast 
              onPress={() => navigation.navigate(routes.chooseRole)}
            />
          </View>
        </Animated.View>

        <Animated.View entering={FadeInUp.duration(500).delay(250)} style={styles.group}>
          <Text style={styles.groupTitle}>{t('profile.preferences')}</Text>
          <View style={styles.groupCard}>
            <SettingsItem 
              icon="language-outline" 
              title={t('profile.language')} 
              subtitle={language} 
              onPress={() => setActiveModal('language')} 
            />
            <SettingsItem 
              icon="moon-outline" 
              title={t('profile.darkMode')} 
              isLast 
              rightElement={
                <Switch 
                  value={darkMode} 
                  onValueChange={setDarkMode} 
                  trackColor={{ true: nyayaColors.light.primary }}
                  thumbColor="#fff"
                />
              } 
            />
          </View>
        </Animated.View>

        <Animated.View entering={FadeInUp.duration(500).delay(350)} style={styles.group}>
          <Text style={styles.groupTitle}>{t('profile.accessibility')}</Text>
          <View style={styles.groupCard}>
            <SettingsItem 
              icon="text-outline" 
              title={t('profile.largeText')} 
              rightElement={
                <Switch 
                  value={largeText} 
                  onValueChange={setLargeText} 
                  trackColor={{ true: nyayaColors.light.primary }}
                  thumbColor="#fff"
                />
              } 
            />
            <SettingsItem 
              icon="volume-high-outline" 
              title={t('profile.voiceOutput')} 
              isLast
              rightElement={
                <Switch 
                  value={voiceOutput} 
                  onValueChange={setVoiceOutput} 
                  trackColor={{ true: nyayaColors.light.primary }}
                  thumbColor="#fff"
                />
              } 
            />
          </View>
        </Animated.View>

        <Animated.View entering={FadeInUp.duration(500).delay(450)} style={styles.group}>
          <Text style={styles.groupTitle}>{t('profile.accountSecurity')}</Text>
          <View style={styles.groupCard}>
            <SettingsItem 
              icon="person-outline" 
              title={t('profile.personalInfo')} 
              subtitle={profile?.name || 'Full Name'}
              onPress={() => setActiveModal('personal')}
            />
            <SettingsItem 
              icon="alert-circle-outline" 
              title={t('profile.emergencyContacts')} 
              subtitle={typeof firstEmergency === 'object' && firstEmergency?.name ? `${firstEmergency.name} (${firstEmergency.relationship})` : (typeof firstEmergency === 'string' ? firstEmergency : "None set")} 
              onPress={() => setActiveModal('emergency')} 
            />
            <SettingsItem 
              icon="document-lock-outline" 
              title={t('profile.privacyPolicy')} 
              isLast
              onPress={() => setActiveModal('privacy')} 
            />
          </View>
        </Animated.View>
        
        <Animated.View entering={FadeInUp.duration(500).delay(550)} style={styles.logoutGroup}>
          <Pressable style={styles.logoutButton} onPress={() => navigation.reset({ index: 0, routes: [{ name: routes.splash }] })}>
            <Text style={styles.logoutText}>{t('profile.logout')}</Text>
          </Pressable>
        </Animated.View>
      </ScrollView>

      {/* Profile Modals */}
      <Modal visible={!!activeModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {renderModalContent()}
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: nyayaSpacing.xxl,
  },
  group: {
    marginTop: nyayaSpacing.xl,
  },
  profileHeaderCard: {
    alignItems: 'center',
    marginBottom: nyayaSpacing.md,
  },
  profileAvatarContainer: {
    position: 'relative',
    width: 80,
    height: 80,
    marginBottom: nyayaSpacing.md,
  },
  profileAvatarGlow: {
    position: 'absolute',
    inset: -4,
    borderRadius: 44,
    opacity: 0.6,
  },
  profileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: nyayaColors.light.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: nyayaColors.light.accent,
  },
  profileInitials: {
    color: nyayaColors.light.accent,
    fontSize: nyayaTypography.size.xxl,
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  profileInfo: {
    alignItems: 'center',
    marginBottom: nyayaSpacing.lg,
  },
  profileName: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.xl,
    fontFamily: nyayaTypography.fontFamily.bold,
    marginBottom: 4,
  },
  profileRole: {
    color: nyayaColors.light.accent,
    fontSize: nyayaTypography.size.sm,
    fontFamily: nyayaTypography.fontFamily.semibold,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  profileStatsRow: {
    flexDirection: 'row',
    width: '100%',
    paddingTop: nyayaSpacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(212, 175, 55, 0.2)',
  },
  profileStat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.xl,
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  statLabel: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.xs,
    fontFamily: nyayaTypography.fontFamily.medium,
    textTransform: 'uppercase',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
  },
  groupTitle: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    fontFamily: nyayaTypography.fontFamily.medium,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginLeft: nyayaSpacing.md,
    marginBottom: nyayaSpacing.sm,
  },
  groupCard: {
    backgroundColor: nyayaColors.light.surface,
    borderRadius: nyayaRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: nyayaColors.light.border,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: nyayaSpacing.md,
  },
  itemIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: nyayaSpacing.md,
  },
  itemContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: nyayaSpacing.md,
    paddingRight: nyayaSpacing.md,
  },
  itemBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: nyayaColors.light.border,
  },
  itemTextWrap: {
    flex: 1,
  },
  itemTitle: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.md,
    fontFamily: nyayaTypography.fontFamily.medium,
  },
  itemSubtitle: {
    color: nyayaColors.light.textSecondary,
    fontSize: nyayaTypography.size.sm,
    fontFamily: nyayaTypography.fontFamily.regular,
    marginTop: 2,
  },
  itemRight: {
    marginLeft: nyayaSpacing.md,
  },
  textInput: {
    backgroundColor: nyayaColors.light.background,
    borderWidth: 1,
    borderColor: nyayaColors.light.border,
    borderRadius: nyayaRadius.md,
    paddingHorizontal: nyayaSpacing.md,
    paddingVertical: nyayaSpacing.sm,
    color: nyayaColors.light.text,
    fontFamily: nyayaTypography.fontFamily.regular,
    fontSize: nyayaTypography.size.md,
  },
  logoutGroup: {
    marginTop: nyayaSpacing.xxl,
    alignItems: 'center',
  },
  logoutButton: {
    paddingVertical: nyayaSpacing.md,
    paddingHorizontal: nyayaSpacing.xl,
  },
  logoutText: {
    color: nyayaColors.light.danger,
    fontSize: nyayaTypography.size.md,
    fontFamily: nyayaTypography.fontFamily.semibold,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(11, 19, 43, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: nyayaSpacing.xl,
  },
  modalContent: {
    backgroundColor: nyayaColors.light.surface,
    borderRadius: nyayaRadius.lg,
    padding: nyayaSpacing.xl,
    width: '100%',
    maxWidth: 400,
  },
  modalInner: {
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: nyayaTypography.size.xl,
    fontFamily: nyayaTypography.fontFamily.bold,
    color: nyayaColors.light.text,
    marginBottom: nyayaSpacing.lg,
  },
  modalText: {
    fontSize: nyayaTypography.size.md,
    fontFamily: nyayaTypography.fontFamily.regular,
    color: nyayaColors.light.textSecondary,
    textAlign: 'center',
    marginBottom: nyayaSpacing.xl,
    lineHeight: 24,
  },
  modalOption: {
    paddingVertical: nyayaSpacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: nyayaColors.light.border,
    width: '100%',
    alignItems: 'center',
  },
  modalOptionText: {
    fontSize: nyayaTypography.size.lg,
    fontFamily: nyayaTypography.fontFamily.medium,
    color: nyayaColors.light.text,
  },
  modalOptionActive: {
    color: nyayaColors.light.primary,
  }
});