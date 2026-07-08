import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { routes } from '../constants';
import { useNyayaTheme } from '../theme';
import type { MainTabParamList, RootStackParamList } from '../types';
import { AppHeader } from '../components';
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
  return (
    <Tabs.Navigator screenOptions={{ headerShown: false }}>
      <Tabs.Screen name={routes.homeDashboard} component={HomeDashboardScreen} options={{ title: 'Home' }} />
      <Tabs.Screen name={routes.trackCase} component={TrackCaseScreen} options={{ title: 'Track' }} />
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
          header: ({ navigation, options }) => (
            <AppHeader
              title={typeof options.title === 'string' ? options.title : 'Nyaya AI'}
              showBack={navigation.canGoBack()}
              onBackPress={navigation.goBack}
            />
          ),
          contentStyle: { backgroundColor: theme.colors.background },
          animation: 'fade_from_bottom',
        }}
      >
        <RootStack.Screen name={routes.splash} component={SplashScreen} options={{ headerShown: false }} />
        <RootStack.Screen name={routes.languageSelection} component={LanguageSelectionScreen} options={{ title: 'Language' }} />
        <RootStack.Screen name={routes.chooseRole} component={ChooseRoleScreen} options={{ title: 'Choose Role' }} />
        <RootStack.Screen name={routes.welcome} component={WelcomeScreen} options={{ title: 'Welcome' }} />
        <RootStack.Screen name={routes.mainTabs} component={MainTabs} options={{ headerShown: false }} />
        <RootStack.Screen name={routes.startLegalHelp} component={StartLegalHelpScreen} options={{ title: 'Start Legal Help' }} />
        <RootStack.Screen name={routes.aiConversation} component={AIConversationScreen} options={{ title: 'Conversation' }} />
        <RootStack.Screen name={routes.evidenceCollection} component={EvidenceCollectionScreen} options={{ title: 'Evidence' }} />
        <RootStack.Screen name={routes.reviewCase} component={ReviewCaseScreen} options={{ title: 'Review Case' }} />
        <RootStack.Screen name={routes.submittedSuccessfully} component={SubmittedSuccessfullyScreen} options={{ title: 'Submitted' }} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}