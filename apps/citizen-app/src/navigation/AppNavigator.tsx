import React from 'react';
import { useWindowDimensions } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { routes } from '../constants';
import { useNyayaTheme } from '../theme';
import type { MainTabParamList, RootStackParamList } from '../types';
import { nyayaColors } from '../theme/colors';
import { nyayaTypography } from '../theme/typography';
import { nyayaRadius } from '../theme/radius';
import { useLanguage } from '../i18n/LanguageContext';
import {
  AIConversationScreen,
  ChooseRoleScreen,
  EvidenceCollectionScreen,
  HomeDashboardScreen,
  LanguageSelectionScreen,
  ProfileScreen,
  ReviewCaseScreen,
  SplashScreen,
  SubmittedSuccessfullyScreen,
  TrackCaseScreen,
  WelcomeScreen,
  ContactInformationScreen,
  KnowYourRightsScreen,
  TrackCaseDetailsScreen,
  OfficerDashboardScreen,
} from '../screens';
import { useAppState } from '../state/AppStateContext';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const Tabs = createBottomTabNavigator<MainTabParamList>();

function MainTabs() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;
  const { t } = useLanguage();
  const { state } = useAppState();
  const isOfficer = state.profile?.role === 'officer';

  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarPosition: isDesktop ? 'left' : 'bottom',
        tabBarActiveTintColor: nyayaColors.light.primary,
        tabBarInactiveTintColor: 'rgba(255, 255, 255, 0.6)',
        tabBarActiveBackgroundColor: isDesktop ? 'rgba(255,255,255,0.12)' : 'transparent',
        tabBarShowLabel: true,
        tabBarLabelStyle: {
          fontFamily: nyayaTypography.fontFamily.semibold,
          fontSize: isDesktop ? 16 : 12,
          marginBottom: isDesktop ? 0 : 2,
          marginLeft: isDesktop ? 4 : 0,
        },
        tabBarStyle: isDesktop
          ? {
              width: 292,
              backgroundColor: 'transparent',
              borderRightWidth: 1,
              borderRightColor: 'rgba(255,255,255,0.08)',
              paddingTop: 32,
              paddingBottom: 32,
            }
          : {
              height: 84,
              backgroundColor: 'rgba(11, 19, 43, 0.75)',
              borderTopWidth: 1,
              borderTopColor: 'rgba(255,255,255,0.08)',
              paddingBottom: 10,
              paddingTop: 10,
            },
        tabBarItemStyle: isDesktop
          ? {
              alignItems: 'center',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              paddingVertical: 14,
              paddingHorizontal: 20,
              marginHorizontal: 16,
              marginBottom: 8,
              borderRadius: nyayaRadius.xl,
            }
          : {
              paddingVertical: 8,
            },
        tabBarIconStyle: {
          marginRight: isDesktop ? 12 : 0,
        },
        tabBarLabelPosition: isDesktop ? 'beside-icon' : 'below-icon',
        tabBarIcon: ({ color, size, focused }) => {
          const iconSize = isDesktop ? 28 : 24;
          const iconName =
            route.name === routes.homeDashboard
              ? focused
                ? 'home'
                : 'home-outline'
              : route.name === routes.trackCase
                ? focused
                  ? 'document-text'
                  : 'document-text-outline'
                : focused
                  ? 'person'
                  : 'person-outline';

          return <Ionicons name={iconName as keyof typeof Ionicons.glyphMap} size={iconSize} color={color} />;
        },
      })}
    >
      <Tabs.Screen name={routes.homeDashboard} component={isOfficer ? OfficerDashboardScreen : HomeDashboardScreen} options={{ title: isOfficer ? 'Dashboard' : t('common.home') }} />
      <Tabs.Screen name={routes.trackCase} component={TrackCaseScreen} options={{ title: t('home.trackCases') }} />
      <Tabs.Screen name={routes.profile} component={ProfileScreen} options={{ title: t('common.profile') }} />
    </Tabs.Navigator>
  );
}

export function AppNavigator() {
  const theme = useNyayaTheme();
  
  const navTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: nyayaColors.light.background,
    },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <RootStack.Navigator
        initialRouteName={routes.splash}
        screenOptions={{
          contentStyle: { backgroundColor: 'transparent' },
          headerShown: false,
          animation: 'fade_from_bottom',
        }}
      >
        <RootStack.Screen name={routes.splash} component={SplashScreen} />
        <RootStack.Screen name={routes.languageSelection} component={LanguageSelectionScreen} />
        <RootStack.Screen name={routes.chooseRole} component={ChooseRoleScreen} />
        <RootStack.Screen name={routes.welcome} component={WelcomeScreen} />
        <RootStack.Screen name={routes.mainTabs} component={MainTabs} />
        <RootStack.Screen name={routes.aiConversation} component={AIConversationScreen} />
        <RootStack.Screen name={routes.evidenceCollection} component={EvidenceCollectionScreen} />
        <RootStack.Screen name={routes.knowYourRights} component={KnowYourRightsScreen} />
        <RootStack.Screen name={routes.reviewCase} component={ReviewCaseScreen} />
        <RootStack.Screen name={routes.trackCaseDetails} component={TrackCaseDetailsScreen} />
        <RootStack.Screen name={routes.contactInformation} component={ContactInformationScreen} />
        <RootStack.Screen name={routes.submittedSuccessfully} component={SubmittedSuccessfullyScreen} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}