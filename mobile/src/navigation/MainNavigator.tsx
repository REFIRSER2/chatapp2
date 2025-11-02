import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { MainTabParamList, ChatStackParamList, ProfileStackParamList, EmoticonStackParamList, SettingsStackParamList } from './types';
import { lightColors } from '@/theme/colors';

// Chat Stack Screens
import ChatListScreen from '@/screens/chat/ChatListScreen';
import DirectChatScreen from '@/screens/chat/DirectChatScreen';
import GroupChatScreen from '@/screens/chat/GroupChatScreen';
import PublicRoomScreen from '@/screens/chat/PublicRoomScreen';

// Profile Stack Screens
import ProfileScreen from '@/screens/profile/ProfileScreen';
import EditProfileScreen from '@/screens/profile/EditProfileScreen';
import StatusScreen from '@/screens/profile/StatusScreen';

// Emoticon Stack Screens
import EmoticonCloudScreen from '@/screens/emoticon/EmoticonCloudScreen';
import UploadEmoticonScreen from '@/screens/emoticon/UploadEmoticonScreen';

// Settings Stack Screens
import SettingsScreen from '@/screens/settings/SettingsScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();
const ChatStack = createStackNavigator<ChatStackParamList>();
const ProfileStack = createStackNavigator<ProfileStackParamList>();
const EmoticonStack = createStackNavigator<EmoticonStackParamList>();
const SettingsStack = createStackNavigator<SettingsStackParamList>();

// Chat Stack Navigator
const ChatStackNavigator: React.FC = () => {
  return (
    <ChatStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: lightColors.primary,
        },
        headerTintColor: lightColors.text,
      }}>
      <ChatStack.Screen
        name="ChatList"
        component={ChatListScreen}
        options={{ title: 'Chats' }}
      />
      <ChatStack.Screen
        name="DirectChat"
        component={DirectChatScreen}
        options={{ title: 'Chat' }}
      />
      <ChatStack.Screen
        name="GroupChat"
        component={GroupChatScreen}
        options={{ title: 'Group Chat' }}
      />
      <ChatStack.Screen
        name="PublicRoom"
        component={PublicRoomScreen}
        options={{ title: 'Public Room' }}
      />
    </ChatStack.Navigator>
  );
};

// Profile Stack Navigator
const ProfileStackNavigator: React.FC = () => {
  return (
    <ProfileStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: lightColors.background,
        },
        headerTintColor: lightColors.text,
      }}>
      <ProfileStack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
      <ProfileStack.Screen
        name="EditProfile"
        component={EditProfileScreen}
        options={{ title: 'Edit Profile' }}
      />
      <ProfileStack.Screen
        name="StatusUpdate"
        component={StatusScreen}
        options={{ title: 'Update Status' }}
      />
    </ProfileStack.Navigator>
  );
};

// Emoticon Stack Navigator
const EmoticonStackNavigator: React.FC = () => {
  return (
    <EmoticonStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: lightColors.background,
        },
        headerTintColor: lightColors.text,
      }}>
      <EmoticonStack.Screen
        name="EmoticonCloud"
        component={EmoticonCloudScreen}
        options={{ title: 'Emoticons' }}
      />
      <EmoticonStack.Screen
        name="UploadEmoticon"
        component={UploadEmoticonScreen}
        options={{ title: 'Upload Emoticon' }}
      />
    </EmoticonStack.Navigator>
  );
};

// Settings Stack Navigator
const SettingsStackNavigator: React.FC = () => {
  return (
    <SettingsStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: lightColors.background,
        },
        headerTintColor: lightColors.text,
      }}>
      <SettingsStack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: 'Settings' }}
      />
    </SettingsStack.Navigator>
  );
};

// Main Tab Navigator
const MainNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: lightColors.primary,
        tabBarInactiveTintColor: lightColors.textSecondary,
        tabBarStyle: {
          backgroundColor: lightColors.background,
          borderTopColor: lightColors.border,
        },
      }}>
      <Tab.Screen
        name="ChatsTab"
        component={ChatStackNavigator}
        options={{ title: 'Chats' }}
      />
      <Tab.Screen
        name="EmoticonTab"
        component={EmoticonStackNavigator}
        options={{ title: 'Emoticons' }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileStackNavigator}
        options={{ title: 'Profile' }}
      />
      <Tab.Screen
        name="SettingsTab"
        component={SettingsStackNavigator}
        options={{ title: 'Settings' }}
      />
    </Tab.Navigator>
  );
};

export default MainNavigator;
