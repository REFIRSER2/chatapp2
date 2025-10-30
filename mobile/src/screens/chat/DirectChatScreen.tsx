import React, { useEffect, useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { ChatStackParamList } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/store';
import { fetchMessages, sendMessage, setActiveChat } from '@/store/slices/chatSlice';
import { SafeArea } from '@/components/common';
import { MessageList, ChatInput, TypingIndicator } from '@/components/chat';
import { MessageType } from '@/types';
import { lightColors } from '@/theme/colors';
import { socket } from '@/services';

type Props = StackScreenProps<ChatStackParamList, 'DirectChat'>;

const DirectChatScreen: React.FC<Props> = ({ route }) => {
  const { chatId } = route.params;
  const dispatch = useAppDispatch();
  const { messages, chats } = useAppSelector((state) => state.chat);
  const { user } = useAppSelector((state) => state.auth);
  const [typingUsers, setTypingUsers] = useState<string[]>([]);

  const chatMessages = messages[chatId] || [];
  const chat = chats[chatId];

  useEffect(() => {
    dispatch(setActiveChat(chatId));
    dispatch(fetchMessages(chatId));

    // Join chat room
    socket.joinChat(chatId);

    // Listen for new messages
    socket.onNewMessage((message) => {
      if (message.chatId === chatId) {
        // Message will be handled by Redux
      }
    });

    // Listen for typing events
    socket.onTyping((event) => {
      if (event.chatId === chatId && event.userId !== user?.id) {
        setTypingUsers((prev) =>
          event.isTyping
            ? [...prev, event.userId]
            : prev.filter((id) => id !== event.userId)
        );
      }
    });

    return () => {
      socket.leaveChat(chatId);
      dispatch(setActiveChat(null));
    };
  }, [chatId, dispatch, user?.id]);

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

        {typingUsers.length > 0 && (
          <TypingIndicator usernames={typingUsers.map((id) => chat?.participantDetails?.find((p) => p.id === id)?.nickname || 'User')} />
        )}

        <ChatInput
          onSend={handleSendMessage}
          onAttachPress={() => {
            // Handle attachment
          }}
          onEmoticonPress={() => {
            // Handle emoticon picker
          }}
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

export default DirectChatScreen;
