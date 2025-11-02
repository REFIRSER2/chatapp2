import { NavigatorScreenParams } from '@react-navigation/native';
import { Chat, User } from '@/types';

// Auth Stack
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  Verification: {
    type: 'email' | 'phone';
    value: string;
  };
  ForgotPassword: undefined;
};

// Chat Stack
export type ChatStackParamList = {
  ChatList: undefined;
  DirectChat: {
    chatId: string;
    userId?: string;
  };
  GroupChat: {
    chatId: string;
  };
  PublicRoom: {
    roomId: string;
  };
  ChatSettings: {
    chatId: string;
  };
  CreateGroup: undefined;
  AddParticipants: {
    chatId: string;
  };
};

// Profile Stack
export type ProfileStackParamList = {
  Profile: {
    userId?: string;
  };
  EditProfile: undefined;
  StatusUpdate: undefined;
  Settings: undefined;
};

// Emoticon Stack
export type EmoticonStackParamList = {
  EmoticonCloud: undefined;
  EmoticonPackDetail: {
    packId: string;
  };
  UploadEmoticon: undefined;
  MyEmoticons: undefined;
};

// Settings Stack
export type SettingsStackParamList = {
  Settings: undefined;
  Account: undefined;
  Privacy: undefined;
  Notifications: undefined;
  Appearance: undefined;
  Language: undefined;
  About: undefined;
};

// Report Stack
export type ReportStackParamList = {
  Report: {
    type: 'user' | 'message' | 'chat';
    targetId: string;
  };
};

// Bottom Tab Navigator
export type MainTabParamList = {
  ChatsTab: NavigatorScreenParams<ChatStackParamList>;
  EmoticonTab: NavigatorScreenParams<EmoticonStackParamList>;
  ProfileTab: NavigatorScreenParams<ProfileStackParamList>;
  SettingsTab: NavigatorScreenParams<SettingsStackParamList>;
};

// Root Stack Navigator
export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
  Report: {
    type: 'user' | 'message' | 'chat';
    targetId: string;
  };
  ImageViewer: {
    images: string[];
    initialIndex?: number;
  };
  VideoPlayer: {
    videoUrl: string;
  };
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
