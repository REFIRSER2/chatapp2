/**
 * Chat and messaging-related type definitions
 * Shared between backend and mobile applications
 */

import { PublicUser } from './user.types';

/**
 * Type of chat (direct message or group)
 */
export enum ChatType {
  DIRECT = 'direct',
  GROUP = 'group',
}

/**
 * Type of message content
 */
export enum MessageType {
  TEXT = 'text',
  IMAGE = 'image',
  VIDEO = 'video',
  AUDIO = 'audio',
  FILE = 'file',
  EMOTICON = 'emoticon',
  LOCATION = 'location',
  CONTACT = 'contact',
  SYSTEM = 'system',
}

/**
 * Message delivery status
 */
export enum MessageStatus {
  SENDING = 'sending',
  SENT = 'sent',
  DELIVERED = 'delivered',
  READ = 'read',
  FAILED = 'failed',
}

/**
 * Chat participant role in group chats
 */
export enum ParticipantRole {
  OWNER = 'owner',
  ADMIN = 'admin',
  MEMBER = 'member',
}

/**
 * Main chat interface
 */
export interface Chat {
  /** Unique chat identifier */
  id: string;

  /** Chat type (direct or group) */
  type: ChatType;

  /** Chat name (for group chats) */
  name?: string;

  /** Chat description (for group chats) */
  description?: string;

  /** Chat avatar/picture URL */
  avatar?: string;

  /** Creator user ID (for group chats) */
  createdBy?: string;

  /** List of participant IDs */
  participantIds: string[];

  /** Last message in the chat */
  lastMessage?: Message;

  /** Timestamp of last message */
  lastMessageAt?: Date;

  /** Number of unread messages for current user */
  unreadCount: number;

  /** Whether chat is muted by current user */
  isMuted: boolean;

  /** Whether chat is pinned by current user */
  isPinned: boolean;

  /** Whether chat is archived by current user */
  isArchived: boolean;

  /** Chat creation timestamp */
  createdAt: Date;

  /** Last chat update timestamp */
  updatedAt: Date;
}

/**
 * Message interface
 */
export interface Message {
  /** Unique message identifier */
  id: string;

  /** Chat ID this message belongs to */
  chatId: string;

  /** Sender user ID */
  senderId: string;

  /** Sender user information */
  sender?: PublicUser;

  /** Message type */
  type: MessageType;

  /** Text content (for text messages) */
  content?: string;

  /** Media URL (for image/video/audio/file messages) */
  mediaUrl?: string;

  /** Media thumbnail URL */
  thumbnailUrl?: string;

  /** Media file size in bytes */
  fileSize?: number;

  /** Media file name */
  fileName?: string;

  /** Media MIME type */
  mimeType?: string;

  /** Duration in seconds (for audio/video) */
  duration?: number;

  /** Width in pixels (for images/videos) */
  width?: number;

  /** Height in pixels (for images/videos) */
  height?: number;

  /** Emoticon ID (for emoticon messages) */
  emoticonId?: string;

  /** Location data (for location messages) */
  location?: MessageLocation;

  /** Contact data (for contact messages) */
  contact?: MessageContact;

  /** Reply to message ID */
  replyToId?: string;

  /** Reply to message */
  replyTo?: Message;

  /** Message mentions (user IDs) */
  mentions: string[];

  /** Message delivery status */
  status: MessageStatus;

  /** Whether message is edited */
  isEdited: boolean;

  /** Edit timestamp */
  editedAt?: Date;

  /** Whether message is deleted */
  isDeleted: boolean;

  /** Delete timestamp */
  deletedAt?: Date;

  /** Message reactions */
  reactions: MessageReaction[];

  /** Message creation timestamp */
  createdAt: Date;

  /** Last message update timestamp */
  updatedAt: Date;
}

/**
 * Location data for location messages
 */
export interface MessageLocation {
  /** Latitude coordinate */
  latitude: number;

  /** Longitude coordinate */
  longitude: number;

  /** Location name/address */
  name?: string;

  /** Location address */
  address?: string;
}

/**
 * Contact data for contact messages
 */
export interface MessageContact {
  /** Contact name */
  name: string;

  /** Contact phone number */
  phoneNumber?: string;

  /** Contact email */
  email?: string;

  /** User ID if contact is a system user */
  userId?: string;
}

/**
 * Message reaction
 */
export interface MessageReaction {
  /** Reaction ID */
  id: string;

  /** Message ID */
  messageId: string;

  /** User who reacted */
  userId: string;

  /** Reaction emoji or emoticon ID */
  reaction: string;

  /** Reaction timestamp */
  createdAt: Date;
}

/**
 * Chat participant
 */
export interface ChatParticipant {
  /** Participant ID */
  id: string;

  /** Chat ID */
  chatId: string;

  /** User ID */
  userId: string;

  /** User information */
  user?: PublicUser;

  /** Participant role (for group chats) */
  role: ParticipantRole;

  /** Custom nickname in this chat */
  nickname?: string;

  /** Timestamp of last read message */
  lastReadAt?: Date;

  /** ID of last read message */
  lastReadMessageId?: string;

  /** Whether notifications are muted */
  isMuted: boolean;

  /** Whether chat is pinned */
  isPinned: boolean;

  /** Whether chat is archived */
  isArchived: boolean;

  /** When participant joined the chat */
  joinedAt: Date;

  /** When participant left the chat (null if still active) */
  leftAt?: Date;
}

/**
 * Typing indicator
 */
export interface TypingIndicator {
  /** Chat ID */
  chatId: string;

  /** User ID who is typing */
  userId: string;

  /** User information */
  user?: PublicUser;

  /** Timestamp when typing started */
  startedAt: Date;
}

/**
 * Message read receipt
 */
export interface ReadReceipt {
  /** Receipt ID */
  id: string;

  /** Message ID */
  messageId: string;

  /** User ID who read the message */
  userId: string;

  /** User information */
  user?: PublicUser;

  /** Read timestamp */
  readAt: Date;
}

/**
 * Chat creation request (for group chats)
 */
export interface CreateGroupChat {
  /** Group name */
  name: string;

  /** Group description */
  description?: string;

  /** Group avatar URL */
  avatar?: string;

  /** Initial participant user IDs */
  participantIds: string[];
}

/**
 * Chat update request
 */
export interface UpdateChat {
  /** Updated name */
  name?: string;

  /** Updated description */
  description?: string;

  /** Updated avatar URL */
  avatar?: string;
}

/**
 * Message send request
 */
export interface SendMessage {
  /** Chat ID */
  chatId: string;

  /** Message type */
  type: MessageType;

  /** Text content */
  content?: string;

  /** Media URL */
  mediaUrl?: string;

  /** Thumbnail URL */
  thumbnailUrl?: string;

  /** File size */
  fileSize?: number;

  /** File name */
  fileName?: string;

  /** MIME type */
  mimeType?: string;

  /** Duration (audio/video) */
  duration?: number;

  /** Width (image/video) */
  width?: number;

  /** Height (image/video) */
  height?: number;

  /** Emoticon ID */
  emoticonId?: string;

  /** Location data */
  location?: MessageLocation;

  /** Contact data */
  contact?: MessageContact;

  /** Reply to message ID */
  replyToId?: string;

  /** Mentioned user IDs */
  mentions?: string[];
}

/**
 * Message update request
 */
export interface UpdateMessage {
  /** Updated text content */
  content?: string;

  /** Updated mentions */
  mentions?: string[];
}

/**
 * Chat search filters
 */
export interface ChatSearchFilters {
  /** Search query (chat name, participant names) */
  query?: string;

  /** Filter by chat type */
  type?: ChatType;

  /** Filter by archived status */
  isArchived?: boolean;

  /** Filter by muted status */
  isMuted?: boolean;

  /** Only show chats with unread messages */
  hasUnread?: boolean;
}

/**
 * Message search filters
 */
export interface MessageSearchFilters {
  /** Search query (message content) */
  query?: string;

  /** Filter by chat ID */
  chatId?: string;

  /** Filter by sender ID */
  senderId?: string;

  /** Filter by message type */
  type?: MessageType;

  /** Filter by date range start */
  startDate?: Date;

  /** Filter by date range end */
  endDate?: Date;

  /** Only show messages with media */
  hasMedia?: boolean;
}

/**
 * Chat statistics
 */
export interface ChatStats {
  /** Chat ID */
  chatId: string;

  /** Total number of messages */
  totalMessages: number;

  /** Total number of participants */
  totalParticipants: number;

  /** Number of active participants */
  activeParticipants: number;

  /** Total media messages */
  mediaMessages: number;

  /** Total emoticon messages */
  emoticonMessages: number;

  /** Chat created timestamp */
  createdAt: Date;

  /** Last activity timestamp */
  lastActivityAt: Date;
}

/**
 * Direct chat identifier (for finding/creating direct chats)
 */
export interface DirectChatIdentifier {
  /** First user ID */
  userId1: string;

  /** Second user ID */
  userId2: string;
}

/**
 * Chat with full participant details
 */
export interface ChatWithParticipants extends Chat {
  /** Full participant details */
  participants: ChatParticipant[];
}

/**
 * Message delivery confirmation
 */
export interface MessageDelivery {
  /** Message ID */
  messageId: string;

  /** Chat ID */
  chatId: string;

  /** Delivery status */
  status: MessageStatus;

  /** Delivery timestamp */
  deliveredAt?: Date;

  /** Read timestamp */
  readAt?: Date;
}
