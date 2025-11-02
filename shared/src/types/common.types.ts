/**
 * Common shared type definitions
 * Shared between backend and mobile applications
 */

/**
 * Standard API response wrapper
 */
export interface ApiResponse<T = any> {
  /** Whether the request was successful */
  success: boolean;

  /** Response data */
  data?: T;

  /** Error message if request failed */
  message?: string;

  /** Timestamp of the response */
  timestamp: Date;
}

/**
 * Paginated response wrapper
 */
export interface PaginatedResponse<T = any> {
  /** Array of items for current page */
  items: T[];

  /** Current page number (1-indexed) */
  page: number;

  /** Number of items per page */
  limit: number;

  /** Total number of items across all pages */
  total: number;

  /** Total number of pages */
  totalPages: number;

  /** Whether there is a next page */
  hasNext: boolean;

  /** Whether there is a previous page */
  hasPrev: boolean;
}

/**
 * Error response
 */
export interface ErrorResponse {
  /** Error code */
  code: string;

  /** Error message */
  message: string;

  /** Additional error details */
  details?: any;

  /** Field-specific errors (for validation) */
  errors?: FieldError[];

  /** Error timestamp */
  timestamp: Date;

  /** Request path that caused the error */
  path?: string;
}

/**
 * Field-level validation error
 */
export interface FieldError {
  /** Field name */
  field: string;

  /** Error message */
  message: string;

  /** Error code */
  code?: string;

  /** Rejected value */
  rejectedValue?: any;
}

/**
 * Pagination parameters for requests
 */
export interface PaginationParams {
  /** Page number (1-indexed, default: 1) */
  page?: number;

  /** Items per page (default: 20) */
  limit?: number;

  /** Sort field */
  sortBy?: string;

  /** Sort order */
  sortOrder?: 'asc' | 'desc';
}

/**
 * Search parameters
 */
export interface SearchParams extends PaginationParams {
  /** Search query string */
  query?: string;

  /** Additional filters */
  filters?: Record<string, any>;
}

/**
 * Date range filter
 */
export interface DateRange {
  /** Start date */
  startDate: Date;

  /** End date */
  endDate: Date;
}

/**
 * File upload information
 */
export interface FileUpload {
  /** Original file name */
  originalName: string;

  /** Uploaded file name (stored) */
  fileName: string;

  /** File URL */
  url: string;

  /** File MIME type */
  mimeType: string;

  /** File size in bytes */
  size: number;

  /** File dimensions (for images) */
  width?: number;

  /** File dimensions (for images) */
  height?: number;

  /** Upload timestamp */
  uploadedAt: Date;
}

/**
 * Geolocation coordinates
 */
export interface Coordinates {
  /** Latitude */
  latitude: number;

  /** Longitude */
  longitude: number;

  /** Accuracy in meters */
  accuracy?: number;

  /** Altitude in meters */
  altitude?: number;

  /** Heading in degrees */
  heading?: number;

  /** Speed in meters per second */
  speed?: number;
}

/**
 * Address information
 */
export interface Address {
  /** Street address line 1 */
  street1?: string;

  /** Street address line 2 */
  street2?: string;

  /** City */
  city?: string;

  /** State/Province */
  state?: string;

  /** Postal/ZIP code */
  postalCode?: string;

  /** Country */
  country?: string;

  /** Country code (ISO 3166-1 alpha-2) */
  countryCode?: string;
}

/**
 * Notification payload
 */
export interface NotificationPayload {
  /** Notification ID */
  id: string;

  /** Notification type */
  type: string;

  /** Notification title */
  title: string;

  /** Notification body/message */
  body: string;

  /** Additional data */
  data?: Record<string, any>;

  /** Icon URL */
  icon?: string;

  /** Image URL */
  image?: string;

  /** Action buttons */
  actions?: NotificationAction[];

  /** Notification timestamp */
  timestamp: Date;
}

/**
 * Notification action button
 */
export interface NotificationAction {
  /** Action ID */
  id: string;

  /** Action label */
  label: string;

  /** Action icon */
  icon?: string;
}

/**
 * WebSocket event
 */
export interface WebSocketEvent<T = any> {
  /** Event type */
  event: string;

  /** Event data */
  data: T;

  /** Event timestamp */
  timestamp: Date;

  /** Event ID */
  eventId?: string;
}

/**
 * Health check response
 */
export interface HealthCheck {
  /** Service status */
  status: 'ok' | 'degraded' | 'down';

  /** Service version */
  version: string;

  /** Uptime in seconds */
  uptime: number;

  /** Dependencies status */
  dependencies?: Record<string, DependencyHealth>;

  /** Check timestamp */
  timestamp: Date;
}

/**
 * Dependency health status
 */
export interface DependencyHealth {
  /** Dependency status */
  status: 'ok' | 'degraded' | 'down';

  /** Response time in ms */
  responseTime?: number;

  /** Error message if down */
  error?: string;
}

/**
 * Rate limit information
 */
export interface RateLimitInfo {
  /** Maximum requests allowed */
  limit: number;

  /** Remaining requests */
  remaining: number;

  /** Time window in seconds */
  windowSeconds: number;

  /** Reset timestamp */
  resetAt: Date;
}

/**
 * Batch operation request
 */
export interface BatchRequest<T = any> {
  /** Array of operations */
  operations: T[];

  /** Whether to stop on first error */
  stopOnError?: boolean;
}

/**
 * Batch operation response
 */
export interface BatchResponse<T = any> {
  /** Array of results */
  results: BatchResult<T>[];

  /** Number of successful operations */
  successCount: number;

  /** Number of failed operations */
  failureCount: number;

  /** Overall success status */
  success: boolean;
}

/**
 * Individual batch operation result
 */
export interface BatchResult<T = any> {
  /** Operation index */
  index: number;

  /** Whether operation succeeded */
  success: boolean;

  /** Result data if successful */
  data?: T;

  /** Error if failed */
  error?: ErrorResponse;
}

/**
 * Audit trail entry (minimal, for tracking changes)
 */
export interface AuditTrail {
  /** Entity ID that was changed */
  entityId: string;

  /** Entity type */
  entityType: string;

  /** Action performed */
  action: 'created' | 'updated' | 'deleted';

  /** User who performed the action */
  userId: string;

  /** Changed fields */
  changes?: Record<string, { old: any; new: any }>;

  /** Timestamp */
  timestamp: Date;
}

/**
 * Metadata for entities
 */
export interface Metadata {
  /** Creation timestamp */
  createdAt: Date;

  /** Last update timestamp */
  updatedAt: Date;

  /** Created by user ID */
  createdBy?: string;

  /** Last updated by user ID */
  updatedBy?: string;

  /** Soft delete timestamp */
  deletedAt?: Date;

  /** Deleted by user ID */
  deletedBy?: string;

  /** Version number for optimistic locking */
  version?: number;
}

/**
 * Sort configuration
 */
export interface SortConfig {
  /** Field to sort by */
  field: string;

  /** Sort direction */
  direction: 'asc' | 'desc';
}

/**
 * Filter configuration
 */
export interface FilterConfig {
  /** Field to filter */
  field: string;

  /** Filter operator */
  operator: 'eq' | 'ne' | 'gt' | 'gte' | 'lt' | 'lte' | 'in' | 'nin' | 'like' | 'between';

  /** Filter value(s) */
  value: any;
}

/**
 * Query builder configuration
 */
export interface QueryConfig {
  /** Filters to apply */
  filters?: FilterConfig[];

  /** Sort configurations */
  sorts?: SortConfig[];

  /** Pagination */
  pagination?: PaginationParams;

  /** Fields to include in response */
  fields?: string[];

  /** Relations to include */
  include?: string[];
}

/**
 * Validation result
 */
export interface ValidationResult {
  /** Whether validation passed */
  valid: boolean;

  /** Validation errors */
  errors?: FieldError[];

  /** Validated data */
  data?: any;
}

/**
 * Operation result with status
 */
export interface OperationResult<T = any> {
  /** Whether operation succeeded */
  success: boolean;

  /** Result data */
  data?: T;

  /** Error message if failed */
  error?: string;

  /** Error code if failed */
  errorCode?: string;

  /** Additional metadata */
  metadata?: Record<string, any>;
}

/**
 * Cache entry metadata
 */
export interface CacheMetadata {
  /** Cache key */
  key: string;

  /** Time to live in seconds */
  ttl: number;

  /** Creation timestamp */
  createdAt: Date;

  /** Expiration timestamp */
  expiresAt: Date;

  /** Hit count */
  hitCount?: number;
}

/**
 * Background job information
 */
export interface BackgroundJob {
  /** Job ID */
  id: string;

  /** Job type */
  type: string;

  /** Job data */
  data: any;

  /** Job status */
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';

  /** Job priority */
  priority: number;

  /** Retry attempts */
  attempts: number;

  /** Maximum retry attempts */
  maxAttempts: number;

  /** Result data if completed */
  result?: any;

  /** Error if failed */
  error?: string;

  /** Job created timestamp */
  createdAt: Date;

  /** Job started timestamp */
  startedAt?: Date;

  /** Job completed timestamp */
  completedAt?: Date;

  /** Next retry timestamp */
  nextRetryAt?: Date;
}

/**
 * Feature flag
 */
export interface FeatureFlag {
  /** Flag key */
  key: string;

  /** Flag name */
  name: string;

  /** Flag description */
  description?: string;

  /** Whether flag is enabled */
  enabled: boolean;

  /** User IDs for which flag is enabled (if not globally enabled) */
  enabledForUsers?: string[];

  /** Percentage rollout (0-100) */
  rolloutPercentage?: number;

  /** Flag created timestamp */
  createdAt: Date;

  /** Flag updated timestamp */
  updatedAt: Date;
}

/**
 * Configuration setting
 */
export interface ConfigSetting {
  /** Setting key */
  key: string;

  /** Setting value */
  value: any;

  /** Setting type */
  type: 'string' | 'number' | 'boolean' | 'json';

  /** Setting description */
  description?: string;

  /** Whether setting is encrypted */
  isEncrypted: boolean;

  /** Updated timestamp */
  updatedAt: Date;

  /** Updated by user ID */
  updatedBy?: string;
}

/**
 * ID parameter
 */
export interface IdParam {
  /** Entity ID */
  id: string;
}

/**
 * Success message response
 */
export interface SuccessMessage {
  /** Success message */
  message: string;

  /** Additional data */
  data?: any;
}

/**
 * Count response
 */
export interface CountResponse {
  /** Total count */
  count: number;
}

/**
 * Exists response
 */
export interface ExistsResponse {
  /** Whether entity exists */
  exists: boolean;
}
