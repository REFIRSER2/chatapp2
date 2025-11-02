import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import FastImage from 'react-native-fast-image';
import { Message, MessageType, MessageStatus } from '@/types';
import { lightColors } from '@/theme/colors';
import { fontSize, fontWeight } from '@/theme/typography';
import { spacing, borderRadius } from '@/theme/spacing';
import { formatters } from '@/utils';

interface ChatBubbleProps {
  message: Message;
  isMine: boolean;
  showAvatar?: boolean;
  onPress?: () => void;
  onLongPress?: () => void;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({
  message,
  isMine,
  showAvatar = true,
  onPress,
  onLongPress,
}) => {
  const renderContent = () => {
    switch (message.type) {
      case MessageType.TEXT:
        return <Text style={styles.messageText}>{message.content}</Text>;

      case MessageType.IMAGE:
        return (
          <FastImage
            source={{ uri: message.content }}
            style={styles.messageImage}
            resizeMode={FastImage.resizeMode.cover}
          />
        );

      case MessageType.EMOTICON:
        return (
          <FastImage
            source={{ uri: message.content }}
            style={styles.emoticonImage}
            resizeMode={FastImage.resizeMode.contain}
          />
        );

      case MessageType.SYSTEM:
        return (
          <View style={styles.systemMessageContainer}>
            <Text style={styles.systemMessageText}>{message.content}</Text>
          </View>
        );

      default:
        return <Text style={styles.messageText}>{message.content}</Text>;
    }
  };

  if (message.type === MessageType.SYSTEM) {
    return (
      <View style={styles.systemMessageWrapper}>
        {renderContent()}
      </View>
    );
  }

  return (
    <View style={[styles.container, isMine ? styles.myMessage : styles.theirMessage]}>
      <TouchableOpacity
        style={[
          styles.bubble,
          isMine ? styles.myBubble : styles.theirBubble,
        ]}
        onPress={onPress}
        onLongPress={onLongPress}
        activeOpacity={0.7}>
        {renderContent()}

        <View style={styles.footer}>
          <Text style={styles.timestamp}>
            {formatters.formatMessageTime(message.createdAt)}
          </Text>

          {isMine && (
            <Text style={styles.status}>
              {message.status === MessageStatus.READ && '✓✓'}
              {message.status === MessageStatus.DELIVERED && '✓'}
              {message.status === MessageStatus.SENT && '✓'}
              {message.status === MessageStatus.SENDING && '○'}
              {message.status === MessageStatus.FAILED && '!'}
            </Text>
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginVertical: spacing.xs,
    paddingHorizontal: spacing.base,
  },
  myMessage: {
    justifyContent: 'flex-end',
  },
  theirMessage: {
    justifyContent: 'flex-start',
  },
  bubble: {
    maxWidth: '75%',
    borderRadius: borderRadius.md,
    padding: spacing.md,
  },
  myBubble: {
    backgroundColor: lightColors.chatBubbleSent,
  },
  theirBubble: {
    backgroundColor: lightColors.chatBubbleReceived,
  },
  messageText: {
    fontSize: fontSize.base,
    color: lightColors.text,
    lineHeight: 20,
  },
  messageImage: {
    width: 200,
    height: 200,
    borderRadius: borderRadius.base,
  },
  emoticonImage: {
    width: 100,
    height: 100,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
    gap: spacing.xs,
  },
  timestamp: {
    fontSize: fontSize.xs,
    color: lightColors.textSecondary,
  },
  status: {
    fontSize: fontSize.xs,
    color: lightColors.textSecondary,
  },
  systemMessageWrapper: {
    alignItems: 'center',
    marginVertical: spacing.md,
  },
  systemMessageContainer: {
    backgroundColor: lightColors.backgroundSecondary,
    borderRadius: borderRadius.base,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  systemMessageText: {
    fontSize: fontSize.sm,
    color: lightColors.textSecondary,
    textAlign: 'center',
  },
});

export default ChatBubble;
