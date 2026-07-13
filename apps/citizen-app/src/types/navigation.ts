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
  AIConversation: undefined;
  EvidenceCollection: undefined;
  ReviewCase: undefined;
  KnowYourRights: undefined;
  ContactInformation: undefined;
  SubmittedSuccessfully: undefined;
  TrackCaseDetails: { complaintId: string };
};