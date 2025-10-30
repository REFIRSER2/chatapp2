/**
 * User-related type definitions
 * Shared between backend and mobile applications
 */

/**
 * User status indicating online presence
 */
export enum UserStatus {
  ONLINE = 'online',
  OFFLINE = 'offline',
  AWAY = 'away',
  DO_NOT_DISTURB = 'do_not_disturb',
}

/**
 * User role for permissions and access control
 */
export enum UserRole {
  USER = 'user',
  MODERATOR = 'moderator',
  ADMIN = 'admin',
}

/**
 * User account verification status
 */
export enum VerificationStatus {
  UNVERIFIED = 'unverified',
  PENDING = 'pending',
  VERIFIED = 'verified',
}

/**
 * Main user interface representing a user in the system
 */
export interface User {
  /** Unique user identifier */
  id: string;

  /** User's email address (unique) */
  email: string;

  /** User's username (unique) */
  username: string;

  /** User's display name */
  displayName: string;

  /** URL to user's profile picture */
  profilePicture?: string;

  /** User's bio or description */
  bio?: string;

  /** User's current online status */
  status: UserStatus;

  /** User's role in the system */
  role: UserRole;

  /** Email verification status */
  emailVerified: boolean;

  /** Account verification status */
  verificationStatus: VerificationStatus;

  /** Timestamp of last seen activity */
  lastSeen: Date;

  /** Account creation timestamp */
  createdAt: Date;

  /** Last account update timestamp */
  updatedAt: Date;

  /** Whether the user account is active */
  isActive: boolean;

  /** Whether the user is currently banned */
  isBanned: boolean;

  /** Ban expiration date if temporarily banned */
  bannedUntil?: Date;

  /** Reason for ban if applicable */
  banReason?: string;
}

/**
 * User profile with additional personal information
 */
export interface Profile {
  /** User ID this profile belongs to */
  userId: string;

  /** User's first name */
  firstName?: string;

  /** User's last name */
  lastName?: string;

  /** User's phone number */
  phoneNumber?: string;

  /** User's date of birth */
  dateOfBirth?: Date;

  /** User's country */
  country?: string;

  /** User's city */
  city?: string;

  /** User's preferred language */
  language: string;

  /** User's timezone */
  timezone: string;

  /** Profile creation timestamp */
  createdAt: Date;

  /** Last profile update timestamp */
  updatedAt: Date;
}

/**
 * Authentication tokens for user sessions
 */
export interface AuthTokens {
  /** JWT access token */
  accessToken: string;

  /** JWT refresh token */
  refreshToken: string;

  /** Access token expiration timestamp */
  accessTokenExpiresAt: Date;

  /** Refresh token expiration timestamp */
  refreshTokenExpiresAt: Date;

  /** Token type (usually "Bearer") */
  tokenType: string;
}

/**
 * User registration request data
 */
export interface UserRegistration {
  /** Email address */
  email: string;

  /** Desired username */
  username: string;

  /** Account password */
  password: string;

  /** Display name */
  displayName: string;

  /** Optional profile picture URL */
  profilePicture?: string;
}

/**
 * User login credentials
 */
export interface UserLogin {
  /** Email or username */
  identifier: string;

  /** Account password */
  password: string;

  /** Optional: Remember me flag */
  rememberMe?: boolean;
}

/**
 * User update data (partial update)
 */
export interface UserUpdate {
  /** Updated display name */
  displayName?: string;

  /** Updated profile picture URL */
  profilePicture?: string;

  /** Updated bio */
  bio?: string;

  /** Updated user status */
  status?: UserStatus;
}

/**
 * Profile update data (partial update)
 */
export interface ProfileUpdate {
  /** Updated first name */
  firstName?: string;

  /** Updated last name */
  lastName?: string;

  /** Updated phone number */
  phoneNumber?: string;

  /** Updated date of birth */
  dateOfBirth?: Date;

  /** Updated country */
  country?: string;

  /** Updated city */
  city?: string;

  /** Updated language preference */
  language?: string;

  /** Updated timezone */
  timezone?: string;
}

/**
 * Password change request
 */
export interface PasswordChange {
  /** Current password */
  currentPassword: string;

  /** New password */
  newPassword: string;
}

/**
 * Password reset request
 */
export interface PasswordResetRequest {
  /** Email address for password reset */
  email: string;
}

/**
 * Password reset confirmation
 */
export interface PasswordReset {
  /** Reset token from email */
  token: string;

  /** New password */
  newPassword: string;
}

/**
 * Public user information (safe to share)
 */
export interface PublicUser {
  /** User ID */
  id: string;

  /** Username */
  username: string;

  /** Display name */
  displayName: string;

  /** Profile picture URL */
  profilePicture?: string;

  /** User bio */
  bio?: string;

  /** Current status */
  status: UserStatus;

  /** Verification status */
  verificationStatus: VerificationStatus;

  /** Last seen timestamp */
  lastSeen: Date;
}

/**
 * User search filters
 */
export interface UserSearchFilters {
  /** Search query (username, display name, email) */
  query?: string;

  /** Filter by user status */
  status?: UserStatus;

  /** Filter by user role */
  role?: UserRole;

  /** Filter by verification status */
  verificationStatus?: VerificationStatus;

  /** Filter by active status */
  isActive?: boolean;

  /** Filter by banned status */
  isBanned?: boolean;
}

/**
 * User preferences and settings
 */
export interface UserPreferences {
  /** User ID */
  userId: string;

  /** Enable push notifications */
  pushNotifications: boolean;

  /** Enable email notifications */
  emailNotifications: boolean;

  /** Enable message sound */
  soundEnabled: boolean;

  /** Theme preference (light/dark) */
  theme: 'light' | 'dark' | 'auto';

  /** Show online status to others */
  showOnlineStatus: boolean;

  /** Show last seen to others */
  showLastSeen: boolean;

  /** Show read receipts */
  readReceipts: boolean;

  /** Allow message requests from strangers */
  allowMessageRequests: boolean;

  /** Created at timestamp */
  createdAt: Date;

  /** Updated at timestamp */
  updatedAt: Date;
}

/**
 * User blocking relationship
 */
export interface UserBlock {
  /** Block ID */
  id: string;

  /** User who initiated the block */
  blockerId: string;

  /** User who is blocked */
  blockedId: string;

  /** Reason for blocking */
  reason?: string;

  /** Block creation timestamp */
  createdAt: Date;
}

/**
 * User contact/friend relationship
 */
export interface UserContact {
  /** Contact relationship ID */
  id: string;

  /** User ID */
  userId: string;

  /** Contact user ID */
  contactId: string;

  /** Contact user details */
  contact: PublicUser;

  /** Custom nickname for this contact */
  nickname?: string;

  /** Whether this is a favorite contact */
  isFavorite: boolean;

  /** Contact added timestamp */
  createdAt: Date;
}
