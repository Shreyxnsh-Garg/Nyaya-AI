import React from 'react';
import { useWindowDimensions } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { routes } from '../constants';
import { useNyayaTheme } from '../theme';
import type { MainTabParamList, RootStackParamList } from '../types';
import { nyayaColors } from '../theme/colors';
import { nyayaTypography } from '../theme/typography';
import {
  AIConversationScreen,
  ChooseRoleScreen,
  EvidenceCollectionScreen,
  HomeDashboardScreen,
  LanguageSelectionScreen,
  ProfileScreen,
  ReviewCaseScreen,
  SplashScreen,
  StartLegalHelpScreen,
  SubmittedSuccessfullyScreen,
  TrackCaseScreen,
  WelcomeScreen,
} from '../screens';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const Tabs = createBottomTabNavigator<MainTabParamList>();

function MainTabs() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;

  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarPosition: isDesktop ? 'left' : 'bottom',
        tabBarActiveTintColor: nyayaColors.light.accent,
        tabBarInactiveTintColor: 'rgba(247, 250, 255, 0.62)',
        tabBarShowLabel: true,
        tabBarLabelStyle: {
          fontFamily: nyayaTypography.fontFamily.semibold,
          fontSize: 12,
          marginBottom: 2,
        },
        tabBarStyle: isDesktop
          ? {
              width: 292,
              backgroundColor: nyayaColors.light.background,
              borderRightWidth: 1,
              borderRightColor: 'rgba(255,255,255,0.08)',
              paddingTop: 18,
              paddingBottom: 18,
            }
          : {
              height: 84,
              backgroundColor: 'rgba(8, 17, 31, 0.94)',
              borderTopWidth: 1,
              borderTopColor: 'rgba(255,255,255,0.08)',
              paddingBottom: 10,
              paddingTop: 10,
            },
        tabBarItemStyle: isDesktop
          ? {
              alignItems: 'flex-start',
              paddingVertical: 12,
              paddingHorizontal: 16,
              marginHorizontal: 10,
              borderRadius: 18,
            }
          : {
              paddingVertical: 8,
            },
        tabBarIconStyle: {
          marginRight: isDesktop ? 10 : 0,
        },
        tabBarLabelPosition: isDesktop ? 'beside-icon' : 'below-icon',
        tabBarIcon: ({ color, size, focused }) => {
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

          return <Ionicons name={iconName as keyof typeof Ionicons.glyphMap} size={size} color={color} />;
        },
      })}
    >
      <Tabs.Screen name={routes.homeDashboard} component={HomeDashboardScreen} options={{ title: 'Home' }} />
      <Tabs.Screen name={routes.trackCase} component={TrackCaseScreen} options={{ title: 'Track case' }} />
      <Tabs.Screen name={routes.profile} component={ProfileScreen} options={{ title: 'Profile' }} />
    </Tabs.Navigator>
  );
}

export function AppNavigator() {
  const theme = useNyayaTheme();

  return (
    <NavigationContainer>
      <RootStack.Navigator
        initialRouteName={routes.splash}
        screenOptions={{
          contentStyle: { backgroundColor: theme.colors.background },
          headerShown: false,
          animation: 'fade_from_bottom',
        }}
      >
        <RootStack.Screen name={routes.splash} component={SplashScreen} />
        <RootStack.Screen name={routes.languageSelection} component={LanguageSelectionScreen} />
        <RootStack.Screen name={routes.chooseRole} component={ChooseRoleScreen} />
        <RootStack.Screen name={routes.welcome} component={WelcomeScreen} />
        <RootStack.Screen name={routes.mainTabs} component={MainTabs} />
        <RootStack.Screen name={routes.startLegalHelp} component={StartLegalHelpScreen} />
        <RootStack.Screen name={routes.aiConversation} component={AIConversationScreen} />
        <RootStack.Screen name={routes.evidenceCollection} component={EvidenceCollectionScreen} />
        <RootStack.Screen name={routes.reviewCase} component={ReviewCaseScreen} />
        <RootStack.Screen name={routes.submittedSuccessfully} component={SubmittedSuccessfullyScreen} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}