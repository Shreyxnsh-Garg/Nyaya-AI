import React, { useEffect, useState, useRef } from 'react';
import { StyleSheet, Text, View, KeyboardAvoidingView, Platform, ScrollView, Pressable, TextInput, Alert } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Animated, { FadeInDown, FadeIn, FadeInUp, Layout, useSharedValue, withRepeat, withTiming, useAnimatedStyle, Easing } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';



import { routes } from '../constants';
import { PrimaryButton, Screen, IconButton, BrandMark } from '../components';
import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';
import { nyayaRadius } from '../theme/radius';
import type { RootStackParamList } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { useAppState } from '../state/AppStateContext';
import { AIService } from '../services/AIService';
import { SpeechService } from '../services/SpeechService';
import { Message, Complaint } from '../types/models';
import TextToSpeechService from "../services/TextToSpeechService";

type Props = NativeStackScreenProps<RootStackParamList, 'AIConversation'>;

const ThinkingDots = () => {
  const dot1 = useSharedValue(0);
  const dot2 = useSharedValue(0);
  const dot3 = useSharedValue(0);

  useEffect(() => {
    dot1.value = withRepeat(withTiming(1, { duration: 600 }), -1, true);
    setTimeout(() => { dot2.value = withRepeat(withTiming(1, { duration: 600 }), -1, true); }, 200);
    setTimeout(() => { dot3.value = withRepeat(withTiming(1, { duration: 600 }), -1, true); }, 400);
  }, []);

  const s1 = useAnimatedStyle(() => ({ opacity: 0.3 + (dot1.value * 0.7), transform: [{ translateY: -3 * dot1.value }] }));
  const s2 = useAnimatedStyle(() => ({ opacity: 0.3 + (dot2.value * 0.7), transform: [{ translateY: -3 * dot2.value }] }));
  const s3 = useAnimatedStyle(() => ({ opacity: 0.3 + (dot3.value * 0.7), transform: [{ translateY: -3 * dot3.value }] }));

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 8 }}>
      <Animated.View style={[{ width: 6, height: 6, borderRadius: 3, backgroundColor: nyayaColors.light.accent }, s1]} />
      <Animated.View style={[{ width: 6, height: 6, borderRadius: 3, backgroundColor: nyayaColors.light.accent }, s2]} />
      <Animated.View style={[{ width: 6, height: 6, borderRadius: 3, backgroundColor: nyayaColors.light.accent }, s3]} />
    </View>
  );
};

export function AIConversationScreen({ navigation }: Props) {
  const lastSentMessageRef = useRef("");
  const lastSentTimeRef = useRef(0);
  const { t, language } = useLanguage();
  const { state, updateActiveComplaint } = useAppState();
  
  const [inputText, setInputText] = useState('');
  const [isAiProcessing, setIsAiProcessing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const isSpeakingRef = useRef(false);
  
  // Voice State
  const [isListening, setIsListening] = useState(false);
  const autoRestartTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isHardwareListeningRef = useRef(false);
  const isUploadingRef = useRef(false);
  
  // Rate Limit State
  const [retryCooldown, setRetryCooldown] = useState(0);

  const scrollViewRef = useRef<ScrollView>(null);
  const lastTranscriptRef = useRef("");

  const activeComplaint = state.activeComplaint;
  
  const activeComplaintRef = useRef(activeComplaint);
  activeComplaintRef.current = activeComplaint;

  useEffect(() => {
  if (!activeComplaint) {
    updateActiveComplaint({
      id: Date.now().toString(),
      title: "New Legal Query",
      messages: [],
      status: "Draft",
      evidence: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isComplete: false,
    });
  }
}, []);
  const messages = activeComplaint?.messages || [];
  
  const lastMessage = messages.length > 0 ? messages[messages.length - 1] : undefined;
  const currentSuggestions = lastMessage?.sender === 'ai' ? lastMessage.suggestions : [];
  const hasCitizenMessage = messages.some(m => m.sender === 'citizen');

  // Animations
  const pulseScale = useSharedValue(1);
  const pulseOpacity = useSharedValue(0.15);
  
  useEffect(() => {
    if (isListening) {
      pulseScale.value = withRepeat(withTiming(1.4, { duration: 1200, easing: Easing.inOut(Easing.ease) }), -1, true);
      pulseOpacity.value = withRepeat(withTiming(0.4, { duration: 1200, easing: Easing.inOut(Easing.ease) }), -1, true);
    } else {
      pulseScale.value = withTiming(1, { duration: 300 });
      pulseOpacity.value = withTiming(0.15, { duration: 300 });
    }
  }, [isListening]);

  const pulseAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: pulseScale.value }],
      opacity: pulseOpacity.value,
    };
  });

  useEffect(() => {
    return () => {
      SpeechService.stopListening();
    };
  }, []);

  useEffect(() => {
    if (activeComplaint && !activeComplaint.id) {
       updateActiveComplaint({ id: Date.now().toString() });
    }
    
    if (activeComplaint && activeComplaint.messages.length === 0) {
      const welcomeMsg: Message = {
        id: Date.now().toString(),
        text: "Hello! I'm Nyaya AI.\nI'll help you prepare your legal complaint.\nPlease describe what happened.\nYou can speak or type in any language.",
        sender: 'ai',
        timestamp: Date.now()
      };
      updateActiveComplaint({
        messages: [welcomeMsg]
      });
    }
  }, [activeComplaint]);

  useEffect(() => {
    if (messages.length > 0) {
      requestAnimationFrame(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      });
    }
  }, [messages.length, isAiProcessing]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (retryCooldown > 0) {
      timer = setInterval(() => {
        setRetryCooldown(prev => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [retryCooldown]);

  const isAiProcessingRef = useRef(false);

  const processNextAIResponse = async (citizenText: string, currentMessages: Message[]) => {
    if (isAiProcessingRef.current) return;
    
    isAiProcessingRef.current = true;
    setIsAiProcessing(true);
    try {
      const latestComplaint = activeComplaintRef.current;
      const response = await AIService.analyzeInput(citizenText, latestComplaint, currentMessages, language);
      
      if (response.retryAfter) {
        setRetryCooldown(response.retryAfter);
      }
      
      const aiMessage: Message = {
        id: Date.now().toString(),
        text: response.reply,
        sender: 'ai',
        timestamp: Date.now(),
        suggestions: response.questions
      };

      updateActiveComplaint((prev) => {
        const updates: Partial<Complaint> = {
          messages: [...prev.messages, aiMessage],
          category: response.category,
          priority: response.priority,
          department: response.department,
          isComplete: response.isComplete
        };
        
        
        if (response.location !== undefined) updates.location = response.location;
        if (response.incidentDate !== undefined) updates.incidentDate = response.incidentDate;
        if (response.incidentTime !== undefined) updates.incidentTime = response.incidentTime;
        if (response.aiSummary !== undefined) updates.aiSummary = response.aiSummary;
        if (response.missingInformation !== undefined) updates.missingInformation = response.missingInformation;

        return updates;
      });
      
      // Stop showing processing dots
      isAiProcessingRef.current = false;
      setIsAiProcessing(false);

      setIsSpeaking(true);
      isSpeakingRef.current = true;
      await TextToSpeechService.speak(response.reply, language);
      setIsSpeaking(false);
      isSpeakingRef.current = false;
      
      if (!response.isComplete) {
        if (autoRestartTimeoutRef.current) {
          clearTimeout(autoRestartTimeoutRef.current);
        }
        autoRestartTimeoutRef.current = setTimeout(() => {
          autoRestartTimeoutRef.current = null;
          toggleVoice();
        }, 800);
      }
    } finally {
      isAiProcessingRef.current = false;
      setIsAiProcessing(false);
    }
  };

  
  const handleSendText = (text: string) => {
    const cleaned = text.trim();
const now = Date.now();

if (
  cleaned === lastSentMessageRef.current &&
  now - lastSentTimeRef.current < 3000
) {
  console.log("Duplicate message ignored");
  return;
}

lastSentMessageRef.current = cleaned;
lastSentTimeRef.current = now;
  if (isAiProcessingRef.current) return;
  if (isSpeakingRef.current) {
    TextToSpeechService.stop();
    setIsSpeaking(false);
    isSpeakingRef.current = false;
  }
  
  if (!text.trim()) {
    return;
  }

  const newMessage: Message = {
    id: Date.now().toString(),
    text,
    sender: 'citizen',
    timestamp: Date.now(),
  };
    
  updateActiveComplaint((prev) => ({
    messages: [...prev.messages, newMessage]
  }));
    
  setInputText('');
    
  // Explicitly call AI using the updated list of messages we know about right now
  const latestComplaint = activeComplaintRef.current;
  const newMessages = latestComplaint ? [...latestComplaint.messages, newMessage] : [newMessage];
  processNextAIResponse(text, newMessages);
};

  const handleSuggestionClick = (suggestion: string) => {
    if (suggestion === "Retry" && retryCooldown > 0) return;
    if (isAiProcessingRef.current) return;
    
    if (isSpeakingRef.current) {
      TextToSpeechService.stop();
      setIsSpeaking(false);
      isSpeakingRef.current = false;
    }
    
    if (isHardwareListeningRef.current) {
      SpeechService.stopListening();
      isHardwareListeningRef.current = false;
      setIsListening(false);
      isUploadingRef.current = true;
    }

    if (suggestion === "Retry") {
      const lastCitizenMessage = [...messages].reverse().find(m => m.sender === 'citizen');
      if (lastCitizenMessage) {
         processNextAIResponse(lastCitizenMessage.text, messages);
      }
      return;
    }

    handleSendText(suggestion);
  };

  const toggleVoice = async () => {
    if (isAiProcessingRef.current || isUploadingRef.current || isSpeakingRef.current) return;

    if (isHardwareListeningRef.current) {
      isHardwareListeningRef.current = false;
      setIsListening(false);
      isUploadingRef.current = true;
      SpeechService.stopListening();
    } else {
      if (autoRestartTimeoutRef.current) {
        clearTimeout(autoRestartTimeoutRef.current);
        autoRestartTimeoutRef.current = null;
      }

      isHardwareListeningRef.current = true;
      setIsListening(true);
      try {
        const finalText = await SpeechService.startListening((text) => {
          // No-op since Sarvam does not stream interim results
        }, language);
        
        isUploadingRef.current = false;
        isHardwareListeningRef.current = false;
        setIsListening(false);
        
        const cleanedText = finalText.trim();

        if (
          cleanedText.length < 3 ||
          cleanedText.toLowerCase() === "stop" ||
          cleanedText === lastTranscriptRef.current
        ) {
          return;
        }

        lastTranscriptRef.current = cleanedText;
        console.log("FINAL TRANSCRIPT:", cleanedText);
        handleSendText(cleanedText);
      } catch (e: any) {
        isUploadingRef.current = false;
        isHardwareListeningRef.current = false;
        setIsListening(false);
        
        if (e?.message === "Empty transcript") return;
        
        if (Platform.OS === 'web') {
          window.alert("Speech recognition is not supported in this browser. Please type your message.");
        } else {
          Alert.alert("Speech Not Supported", "Speech recognition is not supported on this device. Please type your message.");
        }
      }
    }
  };

  const getMicStatusText = () => {
    if (isAiProcessing) return 'Processing...';
    if (isSpeaking) return 'Speaking...';
    if (isListening) return 'Tap again to stop';
    if (activeComplaint?.isComplete) return 'Ready to proceed';
    return 'Tap to speak';
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.keyboardContainer}
    >
      <Screen hideBackButton={true}>
        {/* Top Navigation Bar */}
        <Animated.View entering={FadeInDown.duration(600)} style={styles.topBar}>
          <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={nyayaColors.light.text} />
          </Pressable>
          <View style={styles.logoContainer}>
            <BrandMark size={32} showWordmark={false} />
            <Text style={styles.logoText}>Nyaya AI</Text>
          </View>
        </Animated.View>
        
        {messages.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyPrompt}>Tap the microphone to describe your legal problem</Text>
          </View>
        ) : (
          <ScrollView 
            ref={scrollViewRef}
            style={styles.chatContainer}
            contentContainerStyle={styles.chatContent}
            onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
            showsVerticalScrollIndicator={false}
          >
            {messages.map((msg) => (
              <Animated.View 
                key={msg.id} 
                entering={FadeInUp.duration(400).springify().damping(18)}
                layout={Layout.springify().damping(18)}
                style={[
                  styles.messageWrapper, 
                  msg.sender === 'citizen' ? styles.wrapperCitizen : styles.wrapperAI
                ]}
              >
                {msg.sender === 'ai' && (
                  <View style={styles.aiAvatar}>
                    <Ionicons name="sparkles" size={16} color={nyayaColors.light.accent} />
                  </View>
                )}
                {msg.sender === 'citizen' ? (
                  <View style={[styles.messageBubble, styles.messageCitizen]}>
                    <LinearGradient
                      colors={['#D4AF37', '#C29E2E']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={[StyleSheet.absoluteFill, { borderRadius: nyayaRadius.lg, borderBottomRightRadius: 4 }]}
                    />
                    <Text style={styles.messageTextCitizen}>
                      {msg.text}
                    </Text>
                  </View>
                ) : (
                  <View style={[styles.messageBubble, styles.messageAI]}>
                    <Text style={styles.messageTextAI}>
                      {msg.text}
                    </Text>
                  </View>
                )}
              </Animated.View>
            ))}
            
            {/* Live Transcript Bubble Removed since Sarvam does not stream */}

            {isAiProcessing && (
              <Animated.View entering={FadeIn.duration(400)} style={[styles.messageWrapper, styles.wrapperAI]}>
                <View style={styles.aiAvatar}>
                  <Ionicons name="sparkles" size={16} color={nyayaColors.light.accent} />
                </View>
                <View style={[styles.messageBubble, styles.messageAI]}>
                  <Text style={styles.messageTextAI}>✨ Nyaya AI is understanding your case...</Text>
                  <ThinkingDots />
                </View>
              </Animated.View>
            )}
          </ScrollView>
        )}
        
        {/* Bottom Voice / Interaction Section */}
        <Animated.View entering={FadeInUp.duration(600).delay(200)} style={styles.bottomSection}>
          
          {/* Suggestions if active */}
          {currentSuggestions && currentSuggestions.length > 0 && (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.suggestionsContainer}>
              {currentSuggestions.map((suggestion, idx) => {
                const isRetry = suggestion === "Retry";
                const isCooldown = isRetry && retryCooldown > 0;
                return (
                  <Pressable 
                    key={idx} 
                    style={[styles.suggestionChip, isCooldown && { opacity: 0.5 }]}
                    onPress={() => !isCooldown && handleSuggestionClick(suggestion)}
                    disabled={isCooldown || isAiProcessing}
                  >
                    <Text style={styles.suggestionText}>
                      {isCooldown ? `Retry available in ${retryCooldown}` : suggestion}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          )}

          <View style={styles.voiceSection}>
            <View style={styles.micContainer}>
              <Animated.View style={[styles.micPulse, pulseAnimatedStyle]} />
              <Pressable 
                onPress={toggleVoice} 
                android_ripple={{ color: 'rgba(255,255,255,0.3)', borderless: true, radius: 50 }}
                style={({ pressed }) => [
                  styles.micButton, 
                  (isAiProcessing || isSpeaking) && styles.micButtonDisabled,
                  pressed && { transform: [{ scale: 0.95 }] }
                ]}
                disabled={isAiProcessing || isSpeaking}
              >
                <LinearGradient
                  colors={(isAiProcessing || isSpeaking) ? ['#2E3C66', '#1C2541'] : ['#D4AF37', '#C29E2E']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[StyleSheet.absoluteFill, { borderRadius: 50 }]}
                />
                {isListening ? (
                  <View style={styles.waveformContainer}>
                    {/* Simulated Waveform using styling for a premium feel */}
                    <View style={styles.waveBar} />
                    <View style={[styles.waveBar, { height: 24 }]} />
                    <View style={styles.waveBar} />
                  </View>
                ) : (
                  <Ionicons 
                    name={isAiProcessing ? "hourglass-outline" : "mic"} 
                    size={48} 
                    color={nyayaColors.light.background} 
                    style={{ zIndex: 3 }}
                  />
                )}
              </Pressable>
            </View>
            
            <Text style={styles.micStatusText}>
              {getMicStatusText()}
            </Text>
          </View>
          
          <View style={styles.separatorContainer}>
            <View style={styles.separatorLine} />
            <Text style={styles.separatorText}>or</Text>
            <View style={styles.separatorLine} />
          </View>

          <View style={styles.textInputSection}>
            <View style={styles.inputRow}>
              <TextInput 
                style={styles.textInput}
                placeholder="Tell us what happened..."
                placeholderTextColor={nyayaColors.light.textSecondary}
                value={inputText}
                onChangeText={setInputText}
                multiline
                /* @ts-ignore - outlineStyle is web-only but necessary to remove focus ring */
                style={[styles.textInput, Platform.OS === 'web' && { outlineStyle: 'none' }]}
              />
              <Pressable 
                style={[styles.sendButton, (!inputText.trim() || isAiProcessing) && styles.sendButtonDisabled]}
                onPress={() => handleSendText(inputText)} 
                disabled={!inputText.trim() || isAiProcessing} 
              >
                <Ionicons name="arrow-up" size={20} color={nyayaColors.light.background} />
              </Pressable>
            </View>
          </View>

          {/* Continue Button always present */}
          <Animated.View entering={FadeInUp.duration(400)} style={styles.actions}>
            <PrimaryButton 
              label="Continue" 
              onPress={() => navigation.navigate(routes.evidenceCollection)} 
              icon="arrow-forward" 
              disabled={!hasCitizenMessage}
            />
          </Animated.View>

        </Animated.View>
      </Screen>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: nyayaSpacing.lg,
    paddingBottom: nyayaSpacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  backButton: {
    padding: nyayaSpacing.sm,
    marginRight: nyayaSpacing.sm,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: nyayaSpacing.xs,
  },
  logoText: {
    color: nyayaColors.light.text,
    fontSize: nyayaTypography.size.lg,
    fontFamily: nyayaTypography.fontFamily.bold,
  },
  chatContainer: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyPrompt: {
    color: nyayaColors.light.textSecondary,
    fontFamily: nyayaTypography.fontFamily.medium,
    fontSize: nyayaTypography.size.lg,
    textAlign: 'center',
    paddingHorizontal: nyayaSpacing.xl,
  },
  chatContent: {
    paddingBottom: nyayaSpacing.xxl,
    gap: nyayaSpacing.lg,
  },
  messageWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: nyayaSpacing.xs,
  },
  wrapperCitizen: {
    justifyContent: 'flex-end',
  },
  wrapperAI: {
    justifyContent: 'flex-start',
    gap: nyayaSpacing.sm,
  },
  aiAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
  },
  messageBubble: {
    maxWidth: '85%',
    padding: nyayaSpacing.md,
    borderRadius: nyayaRadius.lg,
    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.05)',
    elevation: 2,
  },
  messageCitizen: {
    backgroundColor: 'transparent', // Gradient handles color
    borderBottomRightRadius: 4,
  },
  messageAI: {
    backgroundColor: nyayaColors.light.surface,
    borderWidth: 1,
    borderColor: nyayaColors.light.border,
    borderBottomLeftRadius: 4,
  },
  messageTextCitizen: {
    color: '#0B132B',
    fontFamily: nyayaTypography.fontFamily.semibold,
    fontSize: nyayaTypography.size.md,
    lineHeight: nyayaTypography.lineHeight.md,
    zIndex: 2,
  },
  messageTextAI: {
    color: nyayaColors.light.text,
    fontFamily: nyayaTypography.fontFamily.regular,
    fontSize: nyayaTypography.size.md,
    lineHeight: nyayaTypography.lineHeight.md,
  },
  bottomSection: {
    paddingTop: nyayaSpacing.md,
  },
  voiceSection: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  micContainer: {
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: nyayaSpacing.md,
  },
  micPulse: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: nyayaColors.light.accent,
  },
  micButton: {
    width: 100, // Large 100px microphone as requested
    height: 100,
    borderRadius: 50,
    backgroundColor: nyayaColors.light.accent,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: nyayaColors.light.accent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 12,
    zIndex: 2,
  },
  waveformContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  waveBar: {
    width: 6,
    height: 12,
    backgroundColor: nyayaColors.light.background,
    borderRadius: 3,
  },
  micButtonDisabled: {
    backgroundColor: nyayaColors.light.border,
    shadowOpacity: 0.1,
  },
  micStatusText: {
    color: nyayaColors.light.text,
    fontFamily: nyayaTypography.fontFamily.medium,
    fontSize: nyayaTypography.size.lg,
    marginBottom: nyayaSpacing.sm,
  },
  separatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: nyayaSpacing.md,
    paddingHorizontal: nyayaSpacing.xl,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  separatorText: {
    color: nyayaColors.light.textSecondary,
    paddingHorizontal: nyayaSpacing.md,
    fontFamily: nyayaTypography.fontFamily.medium,
    fontSize: nyayaTypography.size.sm,
  },
  textInputSection: {
    marginBottom: nyayaSpacing.lg,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: nyayaColors.light.surface,
    borderWidth: 1,
    borderColor: nyayaColors.light.border,
    borderRadius: nyayaRadius.pill,
    paddingHorizontal: nyayaSpacing.sm,
    paddingVertical: 4,
  },
  textInput: {
    flex: 1,
    paddingHorizontal: nyayaSpacing.md,
    paddingVertical: nyayaSpacing.sm,
    color: nyayaColors.light.text,
    fontFamily: nyayaTypography.fontFamily.regular,
    fontSize: nyayaTypography.size.md,
    minHeight: 48,
    maxHeight: 120,
  },
  sendButton: {
    backgroundColor: nyayaColors.light.accent,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: nyayaColors.light.border,
  },
  suggestionsContainer: {
    gap: nyayaSpacing.sm,
    paddingBottom: nyayaSpacing.lg,
  },
  suggestionChip: {
    backgroundColor: 'rgba(28, 37, 65, 0.7)',
    paddingHorizontal: nyayaSpacing.md,
    paddingVertical: nyayaSpacing.sm,
    borderRadius: nyayaRadius.pill,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
  },
  suggestionText: {
    color: nyayaColors.light.primary,
    fontSize: nyayaTypography.size.sm,
    fontFamily: nyayaTypography.fontFamily.medium,
  },
  actions: {
    marginTop: nyayaSpacing.md,
  },
});