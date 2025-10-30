import { User } from './user';

export enum ChatType {
  DIRECT = 'direct',
  GROUP = 'group',
  PUBLIC = 'public',
}

export enum MessageType {
  TEXT = 'text',
  IMAGE = 'image',
  VIDEO = 'video',
  AUDIO = 'audio',
  FILE = 'file',
  EMOTICON = 'emoticon',
  SYSTEM = 'system',
}

export enum MessageStatus {
  SENDING = 'sending',
  SENT = 'sent',
  DELIVERED = 'delivered',
  READ = 'read',
  FAILED = 'failed',
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  sender?: User;
  type: MessageType;
  content: string;
  metadata?: {
    fileName?: string;
    fileSize?: number;
    mimeType?: string;
    thumbnailUrl?: string;
    duration?: number;
    width?: number;
    height?: number;
  };
  status: MessageStatus;
  replyTo?: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string;
}

export interface Chat {
  id: string;
  type: ChatType;
  name?: string;
  avatar?: string;
  description?: string;
  participants: string[];
  participantDetails?: User[];
  lastMessage?: Message;
  unreadCount: number;
  isTyping?: string[];
  isPinned: boolean;
  isMuted: boolean;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface TypingEvent {
  chatId: string;
  userId: string;
  isTyping: boolean;
}

export interface ReadReceipt {
  messageId: string;
  userId: string;
  readAt: string;
}

export interface ChatState {
  chats: { [key: string]: Chat };
  messages: { [chatId: string]: Message[] };
  activeChat: string | null;
  isLoading: boolean;
  error: string | null;
}
