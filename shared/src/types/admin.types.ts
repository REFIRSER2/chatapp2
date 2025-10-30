/**
 * Admin and system management-related type definitions
 * Shared between backend and mobile applications
 */

import { UserRole, UserStatus } from './user.types';

/**
 * Admin permission scopes
 */
export enum AdminPermission {
  // User management
  VIEW_USERS = 'view_users',
  EDIT_USERS = 'edit_users',
  DELETE_USERS = 'delete_users',
  BAN_USERS = 'ban_users',

  // Content moderation
  VIEW_REPORTS = 'view_reports',
  MANAGE_REPORTS = 'manage_reports',
  DELETE_MESSAGES = 'delete_messages',
  DELETE_CHATS = 'delete_chats',

  // Emoticon management
  VIEW_EMOTICONS = 'view_emoticons',
  MANAGE_EMOTICONS = 'manage_emoticons',
  APPROVE_EMOTICONS = 'approve_emoticons',

  // System management
  VIEW_SYSTEM_STATS = 'view_system_stats',
  MANAGE_SYSTEM_SETTINGS = 'manage_system_settings',
  VIEW_AUDIT_LOGS = 'view_audit_logs',

  // Admin management
  VIEW_ADMINS = 'view_admins',
  MANAGE_ADMINS = 'manage_admins',
  ASSIGN_PERMISSIONS = 'assign_permissions',

  // Full access
  SUPER_ADMIN = 'super_admin',
}

/**
 * Admin audit log action types
 */
export enum AuditAction {
  // User actions
  USER_CREATED = 'user_created',
  USER_UPDATED = 'user_updated',
  USER_DELETED = 'user_deleted',
  USER_BANNED = 'user_banned',
  USER_UNBANNED = 'user_unbanned',
  USER_ROLE_CHANGED = 'user_role_changed',

  // Content actions
  MESSAGE_DELETED = 'message_deleted',
  CHAT_DELETED = 'chat_deleted',

  // Report actions
  REPORT_CREATED = 'report_created',
  REPORT_ASSIGNED = 'report_assigned',
  REPORT_RESOLVED = 'report_resolved',
  REPORT_DISMISSED = 'report_dismissed',

  // Emoticon actions
  EMOTICON_CREATED = 'emoticon_created',
  EMOTICON_UPDATED = 'emoticon_updated',
  EMOTICON_DELETED = 'emoticon_deleted',
  PACK_CREATED = 'pack_created',
  PACK_UPDATED = 'pack_updated',
  PACK_DELETED = 'pack_deleted',

  // System actions
  SETTINGS_UPDATED = 'settings_updated',
  SYSTEM_BACKUP = 'system_backup',
  SYSTEM_RESTORE = 'system_restore',

  // Admin actions
  ADMIN_CREATED = 'admin_created',
  ADMIN_UPDATED = 'admin_updated',
  ADMIN_DELETED = 'admin_deleted',
  PERMISSION_GRANTED = 'permission_granted',
  PERMISSION_REVOKED = 'permission_revoked',
}

/**
 * Admin user interface (extends base User with admin-specific fields)
 */
export interface AdminUser {
  /** User ID */
  id: string;

  /** Email */
  email: string;

  /** Username */
  username: string;

  /** Display name */
  displayName: string;

  /** Profile picture URL */
  profilePicture?: string;

  /** User role */
  role: UserRole;

  /** Admin permissions */
  permissions: AdminPermission[];

  /** Whether admin is active */
  isActive: boolean;

  /** Last login timestamp */
  lastLogin?: Date;

  /** Created timestamp */
  createdAt: Date;

  /** Updated timestamp */
  updatedAt: Date;
}

/**
 * System statistics overview
 */
export interface SystemStats {
  /** Total registered users */
  totalUsers: number;

  /** Active users (logged in within last 30 days) */
  activeUsers: number;

  /** Online users (currently) */
  onlineUsers: number;

  /** New users today */
  newUsersToday: number;

  /** New users this week */
  newUsersThisWeek: number;

  /** New users this month */
  newUsersThisMonth: number;

  /** Total chats */
  totalChats: number;

  /** Active chats (with activity in last 30 days) */
  activeChats: number;

  /** Total messages */
  totalMessages: number;

  /** Messages sent today */
  messagesToday: number;

  /** Messages sent this week */
  messagesThisWeek: number;

  /** Messages sent this month */
  messagesThisMonth: number;

  /** Total emoticons */
  totalEmoticons: number;

  /** Total emoticon packs */
  totalEmoticonPacks: number;

  /** Total reports */
  totalReports: number;

  /** Pending reports */
  pendingReports: number;

  /** Reports resolved today */
  reportsResolvedToday: number;

  /** Total banned users */
  bannedUsers: number;

  /** Total suspended users */
  suspendedUsers: number;

  /** Statistics timestamp */
  generatedAt: Date;
}

/**
 * Detailed user statistics
 */
export interface UserStats {
  /** User registrations by day (last 30 days) */
  registrationsByDay: DailyCount[];

  /** Active users by day (last 30 days) */
  activeUsersByDay: DailyCount[];

  /** User distribution by country */
  usersByCountry: Record<string, number>;

  /** User distribution by status */
  usersByStatus: Record<UserStatus, number>;

  /** User distribution by role */
  usersByRole: Record<UserRole, number>;

  /** Average session duration in minutes */
  avgSessionDuration: number;

  /** Statistics period start */
  periodStart: Date;

  /** Statistics period end */
  periodEnd: Date;
}

/**
 * Detailed messaging statistics
 */
export interface MessagingStats {
  /** Messages sent by day (last 30 days) */
  messagesByDay: DailyCount[];

  /** Messages by type */
  messagesByType: Record<string, number>;

  /** Average messages per user */
  avgMessagesPerUser: number;

  /** Average messages per chat */
  avgMessagesPerChat: number;

  /** Peak messaging hours */
  peakHours: HourlyCount[];

  /** Most active chats */
  mostActiveChats: ChatActivity[];

  /** Statistics period start */
  periodStart: Date;

  /** Statistics period end */
  periodEnd: Date;
}

/**
 * Detailed emoticon statistics
 */
export interface EmoticonStats {
  /** Total emoticon usage */
  totalUsage: number;

  /** Emoticon usage by day (last 30 days) */
  usageByDay: DailyCount[];

  /** Top used emoticons */
  topEmoticons: EmoticonUsage[];

  /** Top emoticon packs */
  topPacks: PackUsage[];

  /** Pack downloads by day */
  downloadsByDay: DailyCount[];

  /** Statistics period start */
  periodStart: Date;

  /** Statistics period end */
  periodEnd: Date;
}

/**
 * Daily count interface for statistics
 */
export interface DailyCount {
  /** Date (YYYY-MM-DD) */
  date: string;

  /** Count for that day */
  count: number;
}

/**
 * Hourly count interface for statistics
 */
export interface HourlyCount {
  /** Hour (0-23) */
  hour: number;

  /** Count for that hour */
  count: number;
}

/**
 * Chat activity statistics
 */
export interface ChatActivity {
  /** Chat ID */
  chatId: string;

  /** Chat name */
  chatName?: string;

  /** Message count */
  messageCount: number;

  /** Participant count */
  participantCount: number;

  /** Last activity timestamp */
  lastActivityAt: Date;
}

/**
 * Emoticon usage statistics
 */
export interface EmoticonUsage {
  /** Emoticon ID */
  emoticonId: string;

  /** Emoticon name */
  emoticonName: string;

  /** Usage count */
  usageCount: number;

  /** Unique users */
  uniqueUsers: number;
}

/**
 * Pack usage statistics
 */
export interface PackUsage {
  /** Pack ID */
  packId: string;

  /** Pack name */
  packName: string;

  /** Download count */
  downloadCount: number;

  /** Active users */
  activeUsers: number;

  /** Average rating */
  avgRating?: number;
}

/**
 * Audit log entry
 */
export interface AuditLog {
  /** Log entry ID */
  id: string;

  /** Admin user who performed the action */
  adminId: string;

  /** Admin username */
  adminUsername: string;

  /** Action performed */
  action: AuditAction;

  /** Entity type affected */
  entityType?: string;

  /** Entity ID affected */
  entityId?: string;

  /** Additional metadata */
  metadata?: Record<string, any>;

  /** IP address */
  ipAddress?: string;

  /** User agent */
  userAgent?: string;

  /** Action description */
  description: string;

  /** Action timestamp */
  createdAt: Date;
}

/**
 * System settings
 */
export interface SystemSettings {
  /** Settings ID */
  id: string;

  /** Site name */
  siteName: string;

  /** Site description */
  siteDescription?: string;

  /** Site logo URL */
  logoUrl?: string;

  /** Support email */
  supportEmail: string;

  /** Allow new registrations */
  allowRegistrations: boolean;

  /** Require email verification */
  requireEmailVerification: boolean;

  /** Maximum file upload size in MB */
  maxFileUploadSizeMB: number;

  /** Allowed file types */
  allowedFileTypes: string[];

  /** Maximum message length */
  maxMessageLength: number;

  /** Maximum group chat participants */
  maxGroupParticipants: number;

  /** Enable emoticons */
  enableEmoticons: boolean;

  /** Enable user reporting */
  enableReporting: boolean;

  /** Auto-delete messages after (days, 0 = never) */
  autoDeleteMessagesDays: number;

  /** Maintenance mode */
  maintenanceMode: boolean;

  /** Maintenance message */
  maintenanceMessage?: string;

  /** Settings updated timestamp */
  updatedAt: Date;

  /** Settings updated by admin ID */
  updatedById: string;
}

/**
 * Update system settings request
 */
export interface UpdateSystemSettings {
  /** Updated site name */
  siteName?: string;

  /** Updated site description */
  siteDescription?: string;

  /** Updated logo URL */
  logoUrl?: string;

  /** Updated support email */
  supportEmail?: string;

  /** Updated registration setting */
  allowRegistrations?: boolean;

  /** Updated email verification setting */
  requireEmailVerification?: boolean;

  /** Updated max file size */
  maxFileUploadSizeMB?: number;

  /** Updated allowed file types */
  allowedFileTypes?: string[];

  /** Updated max message length */
  maxMessageLength?: number;

  /** Updated max group participants */
  maxGroupParticipants?: number;

  /** Updated emoticons setting */
  enableEmoticons?: boolean;

  /** Updated reporting setting */
  enableReporting?: boolean;

  /** Updated auto-delete setting */
  autoDeleteMessagesDays?: number;

  /** Updated maintenance mode */
  maintenanceMode?: boolean;

  /** Updated maintenance message */
  maintenanceMessage?: string;
}

/**
 * Admin dashboard summary
 */
export interface AdminDashboard {
  /** System statistics */
  systemStats: SystemStats;

  /** Recent audit logs */
  recentAuditLogs: AuditLog[];

  /** Pending reports count */
  pendingReports: number;

  /** Active admin users count */
  activeAdmins: number;

  /** System health status */
  systemHealth: SystemHealth;

  /** Dashboard generated timestamp */
  generatedAt: Date;
}

/**
 * System health status
 */
export interface SystemHealth {
  /** Overall status */
  status: 'healthy' | 'degraded' | 'down';

  /** Database status */
  database: 'connected' | 'disconnected' | 'slow';

  /** Cache status */
  cache: 'connected' | 'disconnected' | 'slow';

  /** Storage status */
  storage: 'available' | 'limited' | 'full';

  /** API response time in ms */
  apiResponseTime: number;

  /** CPU usage percentage */
  cpuUsage?: number;

  /** Memory usage percentage */
  memoryUsage?: number;

  /** Disk usage percentage */
  diskUsage?: number;

  /** Last health check timestamp */
  lastCheckAt: Date;
}

/**
 * Bulk user action request
 */
export interface BulkUserAction {
  /** User IDs to affect */
  userIds: string[];

  /** Action to perform */
  action: 'ban' | 'unban' | 'delete' | 'activate' | 'deactivate';

  /** Reason for action */
  reason?: string;

  /** Duration in hours (for bans) */
  durationHours?: number;
}

/**
 * Data export request
 */
export interface DataExportRequest {
  /** Export type */
  type: 'users' | 'messages' | 'chats' | 'reports' | 'audit_logs' | 'all';

  /** Export format */
  format: 'json' | 'csv' | 'xlsx';

  /** Filter by date range start */
  startDate?: Date;

  /** Filter by date range end */
  endDate?: Date;

  /** Additional filters */
  filters?: Record<string, any>;
}

/**
 * Data export result
 */
export interface DataExport {
  /** Export ID */
  id: string;

  /** Requested by admin ID */
  requestedById: string;

  /** Export type */
  type: string;

  /** Export format */
  format: string;

  /** Export status */
  status: 'pending' | 'processing' | 'completed' | 'failed';

  /** Download URL (when completed) */
  downloadUrl?: string;

  /** File size in bytes */
  fileSize?: number;

  /** Number of records exported */
  recordCount?: number;

  /** Error message (if failed) */
  errorMessage?: string;

  /** Request timestamp */
  requestedAt: Date;

  /** Completion timestamp */
  completedAt?: Date;

  /** Expiry timestamp (download link expires) */
  expiresAt?: Date;
}

/**
 * Admin notification
 */
export interface AdminNotification {
  /** Notification ID */
  id: string;

  /** Admin user ID */
  adminId: string;

  /** Notification type */
  type: 'report' | 'system' | 'user' | 'security';

  /** Notification title */
  title: string;

  /** Notification message */
  message: string;

  /** Related entity type */
  entityType?: string;

  /** Related entity ID */
  entityId?: string;

  /** Priority level */
  priority: 'low' | 'medium' | 'high' | 'critical';

  /** Whether notification is read */
  isRead: boolean;

  /** Read timestamp */
  readAt?: Date;

  /** Notification creation timestamp */
  createdAt: Date;
}
