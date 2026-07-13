import React from 'react';
import { StyleSheet, View, Text, Pressable, ScrollView, Image } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Animated, { FadeInDown, FadeInUp, FadeIn, Layout, SlideOutRight } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';

import { routes } from '../constants';
import { Card, EmptyState, Input, PrimaryButton, Screen, SectionHeader, IconButton } from '../components';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaRadius } from '../theme/radius';
import { nyayaColors } from '../theme/colors';
import { nyayaTypography } from '../theme/typography';
import type { RootStackParamList } from '../types';
import { useAppState } from '../state/AppStateContext';
import { Evidence } from '../types/models';
import { useLanguage } from '../i18n/LanguageContext';
import { EvidenceAnalysisService } from '../services/EvidenceAnalysisService';

type Props = NativeStackScreenProps<RootStackParamList, 'EvidenceCollection'>;

export function EvidenceCollectionScreen({ navigation }: Props) {
  const { state, updateActiveComplaint } = useAppState();
  const { t } = useLanguage();
  const [note, setNote] = React.useState('');
  const [isUploading, setIsUploading] = React.useState(false);
  const [aiInstructions, setAiInstructions] = React.useState<string>('');
  
  const evidenceList = state.activeComplaint?.evidence || [];

  const getComplaintContext = () => {
    if (!state.activeComplaint) return "";
    return state.activeComplaint.messages
      .map(m => `${m.sender === 'citizen' ? 'Citizen' : 'Assistant'}: ${m.text}`)
      .join('\n');
  };

  React.useEffect(() => {
    const fetchInstructions = async () => {
      const context = getComplaintContext();
      if (context) {
        const instructions = await EvidenceAnalysisService.determineRequiredEvidence(context);
        setAiInstructions(instructions);
      }
    };
    fetchInstructions();
  }, []);

  const handlePickPhoto = async () => {
    try {
      // Try camera first
      let result;
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status === 'granted') {
        result = await ImagePicker.launchCameraAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          quality: 0.8,
          base64: true,
        });
      } else {
        // Fallback to library
        result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          quality: 0.8,
          base64: true,
        });
      }

      const assets = result.assets;
      if (!result.canceled && assets && assets.length > 0) {
        setIsUploading(true);
        const asset = assets[0]!;
        
        // Analyze with Gemini
        let analysis = undefined;
        if (asset.base64) {
          analysis = await EvidenceAnalysisService.analyze(asset.base64, asset.mimeType || 'image/jpeg', getComplaintContext());
        }

        setIsUploading(false);
        addEvidence('photo', asset.uri, analysis);
      }
    } catch (e) {
      console.warn("Failed to pick photo", e);
    }
  };

  const handlePickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'],
        copyToCacheDirectory: true,
      });

      const assets = result.assets;
      if (!result.canceled && assets && assets.length > 0) {
        setIsUploading(true);
        setTimeout(() => {
          setIsUploading(false);
          addEvidence('document', assets[0]!.uri);
        }, 800);
      }
    } catch (e) {
      console.warn("Failed to pick document", e);
    }
  };

  const addEvidence = (type: 'photo' | 'document', uri: string, analysis?: any) => {
    const notesValue = note.trim();
    const newEvidence: Evidence = {
      id: Date.now().toString(),
      type,
      uri,
      createdAt: Date.now(),
      extractedText: analysis?.extractedText,
      aiSummary: analysis?.aiSummary,
      confidenceScore: analysis?.confidenceScore
    };
    if (notesValue) {
      newEvidence.notes = notesValue;
    }
    
    updateActiveComplaint({
      evidence: [...evidenceList, newEvidence]
    });
    setNote('');
  };
  
  const handleDelete = (id: string) => {
    updateActiveComplaint({
      evidence: evidenceList.filter(e => e.id !== id)
    });
  };

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Animated.View entering={FadeInDown.duration(600)}>
          <SectionHeader title={t('evidence.title')} subtitle={t('evidence.subtitle')} />
        </Animated.View>
        
        <Animated.View entering={FadeInUp.duration(600).delay(100)} style={styles.uploadSection}>
          <Text style={styles.sectionLabel}>{t('evidence.add')}</Text>
          <View style={styles.uploadArea}>
            <Animated.View 
              entering={FadeIn.duration(1000)}
              style={[styles.uploadDashedBorder]}
            >
              <View style={styles.uploadIconRow}>
                <Pressable 
                  style={({ pressed }) => [styles.uploadIconButton, pressed && { opacity: 0.7 }]} 
                  onPress={handlePickPhoto}
                >
                  <View style={styles.iconCircle}>
                    <Ionicons name="camera" size={24} color={nyayaColors.light.primary} />
                  </View>
                  <Text style={styles.uploadIconText}>{t('evidence.camera')}</Text>
                </Pressable>
                
                <Pressable 
                  style={({ pressed }) => [styles.uploadIconButton, pressed && { opacity: 0.7 }]} 
                  onPress={handlePickDocument}
                >
                  <View style={styles.iconCircle}>
                    <Ionicons name="document-attach" size={24} color={nyayaColors.light.primary} />
                  </View>
                  <Text style={styles.uploadIconText}>{t('evidence.browse')}</Text>
                </Pressable>
              </View>
              {isUploading ? (
                <Text style={styles.dragDropText}>{t('common.loading')}</Text>
              ) : (
                <Text style={styles.dragDropText}>{aiInstructions || 'Loading recommendations...'}</Text>
              )}
            </Animated.View>
          </View>
          
          <Animated.View entering={FadeIn.duration(400).delay(200)} style={styles.noteInputWrapper}>
            <Input 
              label={t('evidence.note.label')} 
              placeholder={t('evidence.note.placeholder')}
              value={note}
              onChangeText={setNote}
            />
          </Animated.View>
        </Animated.View>

        <Animated.View entering={FadeInUp.duration(600).delay(200)} style={styles.listSection}>
          <Text style={styles.sectionLabel}>{t('evidence.attached', { count: evidenceList.length.toString() })}</Text>
          {evidenceList.length === 0 ? (
            <Card variant="surface">
              <EmptyState title={t('evidence.empty.title')} description={t('evidence.empty.desc')} />
            </Card>
          ) : (
            <View style={styles.evidenceList}>
              {evidenceList.map(evidence => (
                <Animated.View 
                  key={evidence.id} 
                  entering={FadeInDown.duration(400).springify()} 
                  exiting={SlideOutRight.duration(300)}
                  layout={Layout.springify()}
                  style={styles.evidenceItem}
                >
                  <View style={styles.evidenceThumbnail}>
                    {evidence.type === 'photo' ? (
                      <Image source={{ uri: evidence.uri }} style={styles.thumbnailImage} />
                    ) : (
                      <Ionicons 
                        name="document-text" 
                        size={24} 
                        color={nyayaColors.light.primary} 
                      />
                    )}
                  </View>
                  <View style={styles.evidenceMeta}>
                    <Text style={styles.evidenceType}>{evidence.type === 'photo' ? t('evidence.type.photo') : t('evidence.type.document')}</Text>
                    {evidence.notes ? (
                      <Text style={styles.evidenceNote}>{evidence.notes}</Text>
                    ) : (
                      <Text style={styles.evidenceNotePlaceholder}>{t('evidence.noNotes')}</Text>
                    )}
                  </View>
                  <IconButton 
                    icon="trash-outline" 
                    accessibilityLabel={t('evidence.delete')} 
                    onPress={() => handleDelete(evidence.id)} 
                  />
                </Animated.View>
              ))}
            </View>
          )}
        </Animated.View>

        <Animated.View entering={FadeInUp.duration(600).delay(250)} style={styles.aiBox}>
          <Ionicons name="sparkles" size={20} color={nyayaColors.light.accent} />
          <Text style={styles.aiBoxText}>{t('ai.detectedEvidence')}</Text>
        </Animated.View>

        <Animated.View entering={FadeInUp.duration(600).delay(300)} style={styles.actions}>
          <PrimaryButton label={t('common.continue')} onPress={() => navigation.navigate(routes.knowYourRights as never)} />
        </Animated.View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: nyayaSpacing.xl,
  },
  uploadSection: {
    marginTop: nyayaSpacing.lg,
    gap: nyayaSpacing.md,
  },
  sectionLabel: {
    color: nyayaColors.light.text,
    fontFamily: nyayaTypography.fontFamily.semibold,
    fontSize: nyayaTypography.size.lg,
    marginBottom: nyayaSpacing.xs,
  },
  uploadArea: {
    backgroundColor: nyayaColors.light.surfaceSoft,
    borderRadius: nyayaRadius.xl,
    padding: nyayaSpacing.sm,
  },
  uploadDashedBorder: {
    borderWidth: 2,
    borderColor: 'rgba(212, 175, 55, 0.4)',
    borderStyle: 'dashed',
    borderRadius: nyayaRadius.lg,
    padding: nyayaSpacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.02)',
  },
  uploadIconRow: {
    flexDirection: 'row',
    gap: nyayaSpacing.xxl,
    marginBottom: nyayaSpacing.lg,
  },
  uploadIconButton: {
    alignItems: 'center',
    gap: nyayaSpacing.sm,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
  },
  uploadIconText: {
    color: nyayaColors.light.text,
    fontFamily: nyayaTypography.fontFamily.medium,
    fontSize: nyayaTypography.size.sm,
  },
  dragDropText: {
    color: nyayaColors.light.textSecondary,
    fontFamily: nyayaTypography.fontFamily.regular,
    fontSize: nyayaTypography.size.sm,
  },
  noteInputWrapper: {
    marginTop: nyayaSpacing.xs,
  },
  listSection: {
    marginTop: nyayaSpacing.xl,
    gap: nyayaSpacing.md,
  },
  evidenceList: {
    gap: nyayaSpacing.sm,
  },
  evidenceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: nyayaSpacing.md,
    backgroundColor: nyayaColors.light.surfaceSoft,
    borderRadius: nyayaRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  evidenceThumbnail: {
    width: 48,
    height: 48,
    borderRadius: nyayaRadius.md,
    backgroundColor: nyayaColors.light.backgroundSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: nyayaSpacing.md,
    overflow: 'hidden',
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  evidenceMeta: {
    flex: 1,
  },
  evidenceType: {
    color: nyayaColors.light.text,
    fontFamily: nyayaTypography.fontFamily.semibold,
    fontSize: nyayaTypography.size.md,
  },
  evidenceNote: {
    color: nyayaColors.light.textSecondary,
    fontFamily: nyayaTypography.fontFamily.regular,
    fontSize: nyayaTypography.size.sm,
    marginTop: 2,
  },
  evidenceNotePlaceholder: {
    color: 'rgba(0,0,0,0.3)',
    fontFamily: nyayaTypography.fontFamily.regular,
    fontSize: nyayaTypography.size.sm,
    marginTop: 2,
    fontStyle: 'italic',
  },
  actions: {
    marginTop: nyayaSpacing.xl,
  },
  aiBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: nyayaSpacing.sm,
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
    borderWidth: 1,
    borderColor: nyayaColors.light.accentSoft,
    borderRadius: nyayaRadius.md,
    padding: nyayaSpacing.md,
    marginTop: nyayaSpacing.lg,
  },
  aiBoxText: {
    color: nyayaColors.light.accent,
    fontFamily: nyayaTypography.fontFamily.medium,
    fontSize: nyayaTypography.size.sm,
  },
});