import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { ChatStackParamList } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/store';
import { fetchChats } from '@/store/slices/chatSlice';
import { Avatar, SafeArea, LoadingSpinner } from '@/components/common';
import { Chat, ChatType } from '@/types';
import { lightColors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { fontSize, fontWeight } from '@/theme/typography';
import { formatters } from '@/utils';

type Props = StackScreenProps<ChatStackParamList, 'ChatList'>;

const ChatListScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { chats, isLoading } = useAppSelector((state) => state.chat);
  const chatList = Object.values(chats);

  useEffect(() => {
    dispatch(fetchChats());
  }, [dispatch]);

  const handleChatPress = (chat: Chat) => {
    if (chat.type === ChatType.DIRECT) {
      navigation.navigate('DirectChat', { chatId: chat.id });
    } else if (chat.type === ChatType.GROUP) {
      navigation.navigate('GroupChat', { chatId: chat.id });
    } else {
      navigation.navigate('PublicRoom', { roomId: chat.id });
    }
  };

  const renderChatItem = ({ item }: { item: Chat }) => (
    <TouchableOpacity
      style={styles.chatItem}
      onPress={() => handleChatPress(item)}>
      <Avatar
        source={item.avatar}
        size="lg"
        style={styles.avatar}
      />
      <View style={styles.chatInfo}>
        <View style={styles.chatHeader}>
          <Text style={styles.chatName}>{item.name || 'Chat'}</Text>
          {item.lastMessage && (
            <Text style={styles.timestamp}>
              {formatters.formatChatTime(item.lastMessage.createdAt)}
            </Text>
          )}
        </View>
        {item.lastMessage && (
          <Text style={styles.lastMessage} numberOfLines={1}>
            {item.lastMessage.content}
          </Text>
        )}
      </View>
      {item.unreadCount > 0 && (
        <View style={styles.unreadBadge}>
          <Text style={styles.unreadText}>
            {item.unreadCount > 99 ? '99+' : item.unreadCount}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );

  if (isLoading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <SafeArea>
      <FlatList
        data={chatList}
        renderItem={renderChatItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No chats yet</Text>
          </View>
        }
      />
    </SafeArea>
  );
};

const styles = StyleSheet.create({
  listContent: {
    backgroundColor: lightColors.background,
  },
  chatItem: {
    flexDirection: 'row',
    padding: spacing.base,
    borderBottomWidth: 1,
    borderBottomColor: lightColors.border,
    alignItems: 'center',
  },
  avatar: {
    marginRight: spacing.md,
  },
  chatInfo: {
    flex: 1,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  chatName: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
    color: lightColors.text,
  },
  timestamp: {
    fontSize: fontSize.xs,
    color: lightColors.textSecondary,
  },
  lastMessage: {
    fontSize: fontSize.sm,
    color: lightColors.textSecondary,
  },
  unreadBadge: {
    backgroundColor: lightColors.primary,
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xs,
  },
  unreadText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    color: lightColors.text,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing['5xl'],
  },
  emptyText: {
    fontSize: fontSize.lg,
    color: lightColors.textSecondary,
  },
});

export default ChatListScreen;
