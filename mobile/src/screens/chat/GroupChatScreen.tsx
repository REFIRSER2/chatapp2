import React, { useEffect } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { ChatStackParamList } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/store';
import { fetchMessages, sendMessage, setActiveChat } from '@/store/slices/chatSlice';
import { SafeArea } from '@/components/common';
import { MessageList, ChatInput } from '@/components/chat';
import { MessageType } from '@/types';
import { lightColors } from '@/theme/colors';
import { socket } from '@/services';

type Props = StackScreenProps<ChatStackParamList, 'GroupChat'>;

const GroupChatScreen: React.FC<Props> = ({ route }) => {
  const { chatId } = route.params;
  const dispatch = useAppDispatch();
  const { messages } = useAppSelector((state) => state.chat);
  const { user } = useAppSelector((state) => state.auth);

  const chatMessages = messages[chatId] || [];

  useEffect(() => {
    dispatch(setActiveChat(chatId));
    dispatch(fetchMessages(chatId));
    socket.joinChat(chatId);

    return () => {
      socket.leaveChat(chatId);
      dispatch(setActiveChat(null));
    };
  }, [chatId, dispatch]);

  const handleSendMessage = async (content: string) => {
    await dispatch(
      sendMessage({
        chatId,
        content,
        type: MessageType.TEXT,
      })
    );
  };

  return (
    <SafeArea>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={100}>
        <MessageList
          messages={chatMessages}
          currentUserId={user?.id || ''}
        />

        <ChatInput
          onSend={handleSendMessage}
          onAttachPress={() => {}}
          onEmoticonPress={() => {}}
        />
      </KeyboardAvoidingView>
    </SafeArea>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightColors.background,
  },
});

export default GroupChatScreen;
