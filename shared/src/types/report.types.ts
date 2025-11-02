/**
 * Report and moderation-related type definitions
 * Shared between backend and mobile applications
 */

import { PublicUser } from './user.types';

/**
 * Report reason categories
 */
export enum ReportReason {
  SPAM = 'spam',
  HARASSMENT = 'harassment',
  HATE_SPEECH = 'hate_speech',
  VIOLENCE = 'violence',
  NUDITY = 'nudity',
  ILLEGAL_CONTENT = 'illegal_content',
  IMPERSONATION = 'impersonation',
  SELF_HARM = 'self_harm',
  SCAM = 'scam',
  FALSE_INFORMATION = 'false_information',
  INAPPROPRIATE_CONTENT = 'inappropriate_content',
  COPYRIGHT_VIOLATION = 'copyright_violation',
  OTHER = 'other',
}

/**
 * Report status
 */
export enum ReportStatus {
  PENDING = 'pending',
  REVIEWING = 'reviewing',
  RESOLVED = 'resolved',
  DISMISSED = 'dismissed',
  ESCALATED = 'escalated',
}

/**
 * Report entity type (what is being reported)
 */
export enum ReportEntityType {
  USER = 'user',
  MESSAGE = 'message',
  CHAT = 'chat',
  EMOTICON = 'emoticon',
  EMOTICON_PACK = 'emoticon_pack',
}

/**
 * Report action taken
 */
export enum ReportAction {
  NO_ACTION = 'no_action',
  WARNING_SENT = 'warning_sent',
  CONTENT_REMOVED = 'content_removed',
  USER_SUSPENDED = 'user_suspended',
  USER_BANNED = 'user_banned',
  CHAT_DISABLED = 'chat_disabled',
  EMOTICON_REMOVED = 'emoticon_removed',
  PACK_REMOVED = 'pack_removed',
  ESCALATED_TO_ADMIN = 'escalated_to_admin',
  REFERRED_TO_AUTHORITIES = 'referred_to_authorities',
}

/**
 * Report priority level
 */
export enum ReportPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical',
}

/**
 * Main report interface
 */
export interface Report {
  /** Unique report identifier */
  id: string;

  /** User who submitted the report */
  reporterId: string;

  /** Reporter user information */
  reporter?: PublicUser;

  /** Type of entity being reported */
  entityType: ReportEntityType;

  /** ID of entity being reported */
  entityId: string;

  /** Reported user ID (if applicable) */
  reportedUserId?: string;

  /** Reported user information */
  reportedUser?: PublicUser;

  /** Report reason category */
  reason: ReportReason;

  /** Detailed description from reporter */
  description: string;

  /** Additional evidence URLs (screenshots, etc.) */
  evidenceUrls: string[];

  /** Report status */
  status: ReportStatus;

  /** Report priority */
  priority: ReportPriority;

  /** Moderator/admin who is handling the report */
  assignedToId?: string;

  /** Assigned moderator information */
  assignedTo?: PublicUser;

  /** Action taken on the report */
  action?: ReportAction;

  /** Admin notes/comments */
  adminNotes?: string;

  /** Resolution notes */
  resolutionNotes?: string;

  /** When report was assigned */
  assignedAt?: Date;

  /** When review started */
  reviewStartedAt?: Date;

  /** When report was resolved */
  resolvedAt?: Date;

  /** Report creation timestamp */
  createdAt: Date;

  /** Last report update timestamp */
  updatedAt: Date;
}

/**
 * Create report request
 */
export interface CreateReport {
  /** Type of entity being reported */
  entityType: ReportEntityType;

  /** ID of entity being reported */
  entityId: string;

  /** Report reason */
  reason: ReportReason;

  /** Detailed description */
  description: string;

  /** Evidence URLs */
  evidenceUrls?: string[];
}

/**
 * Update report request (admin/moderator)
 */
export interface UpdateReport {
  /** Updated status */
  status?: ReportStatus;

  /** Updated priority */
  priority?: ReportPriority;

  /** Assign to moderator/admin */
  assignedToId?: string;

  /** Action taken */
  action?: ReportAction;

  /** Admin notes */
  adminNotes?: string;

  /** Resolution notes */
  resolutionNotes?: string;
}

/**
 * Report search filters
 */
export interface ReportSearchFilters {
  /** Filter by reporter ID */
  reporterId?: string;

  /** Filter by reported user ID */
  reportedUserId?: string;

  /** Filter by entity type */
  entityType?: ReportEntityType;

  /** Filter by reason */
  reason?: ReportReason;

  /** Filter by status */
  status?: ReportStatus;

  /** Filter by priority */
  priority?: ReportPriority;

  /** Filter by assigned moderator */
  assignedToId?: string;

  /** Filter by action taken */
  action?: ReportAction;

  /** Filter by date range start */
  startDate?: Date;

  /** Filter by date range end */
  endDate?: Date;

  /** Only show unassigned reports */
  unassignedOnly?: boolean;
}

/**
 * Report statistics
 */
export interface ReportStats {
  /** Total number of reports */
  totalReports: number;

  /** Pending reports */
  pendingReports: number;

  /** Reports under review */
  reviewingReports: number;

  /** Resolved reports */
  resolvedReports: number;

  /** Dismissed reports */
  dismissedReports: number;

  /** Reports by reason */
  reportsByReason: Record<ReportReason, number>;

  /** Reports by entity type */
  reportsByEntityType: Record<ReportEntityType, number>;

  /** Reports by priority */
  reportsByPriority: Record<ReportPriority, number>;

  /** Average resolution time in hours */
  avgResolutionTime?: number;

  /** Statistics period start */
  periodStart: Date;

  /** Statistics period end */
  periodEnd: Date;
}

/**
 * Moderation action (logged action taken by moderators)
 */
export interface ModerationAction {
  /** Action ID */
  id: string;

  /** Moderator who took the action */
  moderatorId: string;

  /** Moderator information */
  moderator?: PublicUser;

  /** Related report ID (if applicable) */
  reportId?: string;

  /** Target user ID (if applicable) */
  targetUserId?: string;

  /** Target user information */
  targetUser?: PublicUser;

  /** Entity type affected */
  entityType: ReportEntityType;

  /** Entity ID affected */
  entityId: string;

  /** Action taken */
  action: ReportAction;

  /** Reason for action */
  reason: string;

  /** Additional details */
  details?: string;

  /** Duration in hours (for suspensions) */
  duration?: number;

  /** When action expires (for temporary actions) */
  expiresAt?: Date;

  /** Action timestamp */
  createdAt: Date;
}

/**
 * User warning
 */
export interface UserWarning {
  /** Warning ID */
  id: string;

  /** User who received the warning */
  userId: string;

  /** User information */
  user?: PublicUser;

  /** Moderator who issued the warning */
  issuedById: string;

  /** Moderator information */
  issuedBy?: PublicUser;

  /** Related report ID */
  reportId?: string;

  /** Warning reason */
  reason: ReportReason;

  /** Warning message */
  message: string;

  /** Severity level (1-3, 3 being most severe) */
  severity: number;

  /** Whether user acknowledged the warning */
  acknowledged: boolean;

  /** When user acknowledged */
  acknowledgedAt?: Date;

  /** Warning issued timestamp */
  createdAt: Date;
}

/**
 * User suspension
 */
export interface UserSuspension {
  /** Suspension ID */
  id: string;

  /** Suspended user ID */
  userId: string;

  /** User information */
  user?: PublicUser;

  /** Moderator who issued suspension */
  issuedById: string;

  /** Moderator information */
  issuedBy?: PublicUser;

  /** Related report ID */
  reportId?: string;

  /** Suspension reason */
  reason: ReportReason;

  /** Detailed explanation */
  description: string;

  /** Suspension start timestamp */
  startedAt: Date;

  /** Suspension end timestamp (null for permanent) */
  endsAt?: Date;

  /** Whether suspension is active */
  isActive: boolean;

  /** Whether suspension was appealed */
  appealed: boolean;

  /** Appeal reason if applicable */
  appealReason?: string;

  /** Appeal decision */
  appealDecision?: 'approved' | 'rejected' | 'pending';

  /** Appeal decided by */
  appealDecidedById?: string;

  /** Appeal decision timestamp */
  appealDecidedAt?: Date;

  /** Suspension created timestamp */
  createdAt: Date;

  /** Last update timestamp */
  updatedAt: Date;
}

/**
 * Create user warning request
 */
export interface CreateUserWarning {
  /** User ID to warn */
  userId: string;

  /** Report ID reference */
  reportId?: string;

  /** Warning reason */
  reason: ReportReason;

  /** Warning message */
  message: string;

  /** Severity (1-3) */
  severity: number;
}

/**
 * Create user suspension request
 */
export interface CreateUserSuspension {
  /** User ID to suspend */
  userId: string;

  /** Report ID reference */
  reportId?: string;

  /** Suspension reason */
  reason: ReportReason;

  /** Detailed description */
  description: string;

  /** Duration in hours (null for permanent) */
  durationHours?: number;
}

/**
 * Appeal suspension request
 */
export interface AppealSuspension {
  /** Suspension ID */
  suspensionId: string;

  /** Appeal reason */
  appealReason: string;
}

/**
 * Decide on suspension appeal request
 */
export interface DecideAppeal {
  /** Suspension ID */
  suspensionId: string;

  /** Appeal decision */
  decision: 'approved' | 'rejected';

  /** Decision notes */
  notes?: string;
}

/**
 * Content moderation queue item
 */
export interface ModerationQueueItem {
  /** Queue item ID */
  id: string;

  /** Entity type */
  entityType: ReportEntityType;

  /** Entity ID */
  entityId: string;

  /** Related report ID */
  reportId?: string;

  /** Priority */
  priority: ReportPriority;

  /** Assigned moderator ID */
  assignedToId?: string;

  /** Queue position */
  position: number;

  /** Added to queue timestamp */
  addedAt: Date;
}

/**
 * Auto-moderation rule
 */
export interface AutoModerationRule {
  /** Rule ID */
  id: string;

  /** Rule name */
  name: string;

  /** Rule description */
  description?: string;

  /** Entity type this rule applies to */
  entityType: ReportEntityType;

  /** Rule pattern/condition (regex or keywords) */
  pattern: string;

  /** Action to take when rule matches */
  action: ReportAction;

  /** Whether rule is active */
  isActive: boolean;

  /** Number of times rule was triggered */
  triggerCount: number;

  /** Rule created timestamp */
  createdAt: Date;

  /** Last update timestamp */
  updatedAt: Date;
}
