import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { lightColors } from '@/theme/colors';
import { fontSize } from '@/theme/typography';
import { spacing, borderRadius } from '@/theme/spacing';

interface ChatInputProps {
  onSend: (message: string) => void;
  onAttachPress?: () => void;
  onEmoticonPress?: () => void;
  placeholder?: string;
  containerStyle?: ViewStyle;
}

const ChatInput: React.FC<ChatInputProps> = ({
  onSend,
  onAttachPress,
  onEmoticonPress,
  placeholder = 'Type a message...',
  containerStyle,
}) => {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim().length > 0) {
      onSend(message.trim());
      setMessage('');
    }
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {onAttachPress && (
        <TouchableOpacity style={styles.iconButton} onPress={onAttachPress}>
          <View style={styles.iconPlaceholder} />
        </TouchableOpacity>
      )}

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={message}
          onChangeText={setMessage}
          placeholder={placeholder}
          placeholderTextColor={lightColors.textTertiary}
          multiline
          maxLength={1000}
        />
      </View>

      {onEmoticonPress && (
        <TouchableOpacity style={styles.iconButton} onPress={onEmoticonPress}>
          <View style={styles.iconPlaceholder} />
        </TouchableOpacity>
      )}

      <TouchableOpacity
        style={[
          styles.sendButton,
          message.trim().length === 0 && styles.sendButtonDisabled,
        ]}
        onPress={handleSend}
        disabled={message.trim().length === 0}>
        <View style={styles.sendIcon} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
    backgroundColor: lightColors.background,
    borderTopWidth: 1,
    borderTopColor: lightColors.border,
  },
  iconButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: spacing.xs,
  },
  iconPlaceholder: {
    width: 24,
    height: 24,
    backgroundColor: lightColors.textSecondary,
    borderRadius: 12,
  },
  inputContainer: {
    flex: 1,
    backgroundColor: lightColors.backgroundSecondary,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    maxHeight: 100,
  },
  input: {
    fontSize: fontSize.base,
    color: lightColors.text,
    minHeight: 24,
    maxHeight: 80,
  },
  sendButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: lightColors.primary,
    borderRadius: 18,
    marginLeft: spacing.sm,
  },
  sendButtonDisabled: {
    opacity: 0.4,
  },
  sendIcon: {
    width: 0,
    height: 0,
    borderLeftWidth: 12,
    borderRightWidth: 0,
    borderTopWidth: 8,
    borderBottomWidth: 8,
    borderLeftColor: lightColors.text,
    borderRightColor: 'transparent',
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    marginLeft: 2,
  },
});

export default ChatInput;
