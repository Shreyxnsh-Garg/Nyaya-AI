import type { NavigatorScreenParams } from '@react-navigation/native';

export type MainTabParamList = {
  HomeDashboard: undefined;
  TrackCase: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Splash: undefined;
  LanguageSelection: undefined;
  ChooseRole: undefined;
  Welcome: undefined;
  MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;
  StartLegalHelp: undefined;
  AIConversation: undefined;
  EvidenceCollection: undefined;
  ReviewCase: undefined;
  SubmittedSuccessfully: undefined;
};