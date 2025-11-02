/**
 * Emoticon-related type definitions
 * Shared between backend and mobile applications
 */

/**
 * Emoticon category for organization
 */
export enum EmoticonCategory {
  POPULAR = 'popular',
  RECENT = 'recent',
  SMILEYS = 'smileys',
  ANIMALS = 'animals',
  FOOD = 'food',
  ACTIVITIES = 'activities',
  TRAVEL = 'travel',
  OBJECTS = 'objects',
  SYMBOLS = 'symbols',
  FLAGS = 'flags',
  CUSTOM = 'custom',
}

/**
 * Emoticon pack type
 */
export enum EmoticonPackType {
  FREE = 'free',
  PREMIUM = 'premium',
  CUSTOM = 'custom',
}

/**
 * Emoticon pack status
 */
export enum EmoticonPackStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  ARCHIVED = 'archived',
}

/**
 * Main emoticon interface
 */
export interface Emoticon {
  /** Unique emoticon identifier */
  id: string;

  /** Emoticon pack ID this belongs to */
  packId: string;

  /** Emoticon name/title */
  name: string;

  /** Emoticon description */
  description?: string;

  /** Emoticon image URL */
  imageUrl: string;

  /** Thumbnail URL */
  thumbnailUrl?: string;

  /** Animated version URL (if available) */
  animatedUrl?: string;

  /** Whether this is an animated emoticon */
  isAnimated: boolean;

  /** Emoticon category */
  category: EmoticonCategory;

  /** Search tags/keywords */
  tags: string[];

  /** Emoticon shortcode (e.g., :smile:) */
  shortcode: string;

  /** Alternative shortcodes */
  aliases: string[];

  /** Width in pixels */
  width?: number;

  /** Height in pixels */
  height?: number;

  /** File size in bytes */
  fileSize?: number;

  /** Sort order within pack */
  sortOrder: number;

  /** Number of times used */
  usageCount: number;

  /** Whether emoticon is active */
  isActive: boolean;

  /** Emoticon creation timestamp */
  createdAt: Date;

  /** Last emoticon update timestamp */
  updatedAt: Date;
}

/**
 * Emoticon pack interface
 */
export interface EmoticonPack {
  /** Unique pack identifier */
  id: string;

  /** Pack name */
  name: string;

  /** Pack description */
  description?: string;

  /** Pack cover/preview image URL */
  coverImageUrl?: string;

  /** Pack creator/author */
  author?: string;

  /** Pack type (free/premium/custom) */
  type: EmoticonPackType;

  /** Pack status */
  status: EmoticonPackStatus;

  /** Pack category */
  category: EmoticonCategory;

  /** Pack version */
  version: string;

  /** Number of emoticons in pack */
  emoticonCount: number;

  /** Price in cents (for premium packs) */
  price?: number;

  /** Currency code (e.g., USD) */
  currency?: string;

  /** Number of downloads */
  downloadCount: number;

  /** Number of active users */
  activeUsers: number;

  /** Average rating (1-5) */
  rating?: number;

  /** Number of ratings */
  ratingCount: number;

  /** Whether pack is featured */
  isFeatured: boolean;

  /** Sort order for display */
  sortOrder: number;

  /** Pack creation timestamp */
  createdAt: Date;

  /** Last pack update timestamp */
  updatedAt: Date;

  /** Pack publication timestamp */
  publishedAt?: Date;
}

/**
 * User's emoticon pack (purchased or subscribed)
 */
export interface UserEmoticonPack {
  /** Relationship ID */
  id: string;

  /** User ID */
  userId: string;

  /** Emoticon pack ID */
  packId: string;

  /** Emoticon pack details */
  pack?: EmoticonPack;

  /** Whether pack is enabled/active for user */
  isEnabled: boolean;

  /** Purchase timestamp */
  purchasedAt?: Date;

  /** Pack added to user's collection timestamp */
  addedAt: Date;

  /** Last used timestamp */
  lastUsedAt?: Date;
}

/**
 * User's favorite emoticons
 */
export interface UserFavoriteEmoticon {
  /** Relationship ID */
  id: string;

  /** User ID */
  userId: string;

  /** Emoticon ID */
  emoticonId: string;

  /** Emoticon details */
  emoticon?: Emoticon;

  /** Favorite added timestamp */
  addedAt: Date;
}

/**
 * User's recent emoticons
 */
export interface UserRecentEmoticon {
  /** User ID */
  userId: string;

  /** Emoticon ID */
  emoticonId: string;

  /** Emoticon details */
  emoticon?: Emoticon;

  /** Last used timestamp */
  lastUsedAt: Date;

  /** Usage count */
  usageCount: number;
}

/**
 * Emoticon usage statistics
 */
export interface EmoticonUsageStats {
  /** Emoticon ID */
  emoticonId: string;

  /** Total usage count */
  totalUsage: number;

  /** Usage count today */
  usageToday: number;

  /** Usage count this week */
  usageThisWeek: number;

  /** Usage count this month */
  usageThisMonth: number;

  /** Unique users count */
  uniqueUsers: number;

  /** Last used timestamp */
  lastUsedAt: Date;
}

/**
 * Create emoticon pack request
 */
export interface CreateEmoticonPack {
  /** Pack name */
  name: string;

  /** Pack description */
  description?: string;

  /** Cover image URL */
  coverImageUrl?: string;

  /** Author name */
  author?: string;

  /** Pack type */
  type: EmoticonPackType;

  /** Pack category */
  category: EmoticonCategory;

  /** Pack version */
  version: string;

  /** Price (for premium packs) */
  price?: number;

  /** Currency code */
  currency?: string;
}

/**
 * Update emoticon pack request
 */
export interface UpdateEmoticonPack {
  /** Updated name */
  name?: string;

  /** Updated description */
  description?: string;

  /** Updated cover image URL */
  coverImageUrl?: string;

  /** Updated author */
  author?: string;

  /** Updated status */
  status?: EmoticonPackStatus;

  /** Updated category */
  category?: EmoticonCategory;

  /** Updated version */
  version?: string;

  /** Updated price */
  price?: number;

  /** Updated currency */
  currency?: string;

  /** Updated featured status */
  isFeatured?: boolean;
}

/**
 * Create emoticon request
 */
export interface CreateEmoticon {
  /** Pack ID */
  packId: string;

  /** Emoticon name */
  name: string;

  /** Description */
  description?: string;

  /** Image URL */
  imageUrl: string;

  /** Thumbnail URL */
  thumbnailUrl?: string;

  /** Animated URL */
  animatedUrl?: string;

  /** Is animated flag */
  isAnimated: boolean;

  /** Category */
  category: EmoticonCategory;

  /** Search tags */
  tags: string[];

  /** Shortcode */
  shortcode: string;

  /** Alternative shortcodes */
  aliases?: string[];

  /** Width */
  width?: number;

  /** Height */
  height?: number;

  /** File size */
  fileSize?: number;
}

/**
 * Update emoticon request
 */
export interface UpdateEmoticon {
  /** Updated name */
  name?: string;

  /** Updated description */
  description?: string;

  /** Updated image URL */
  imageUrl?: string;

  /** Updated thumbnail URL */
  thumbnailUrl?: string;

  /** Updated animated URL */
  animatedUrl?: string;

  /** Updated animated flag */
  isAnimated?: boolean;

  /** Updated category */
  category?: EmoticonCategory;

  /** Updated tags */
  tags?: string[];

  /** Updated shortcode */
  shortcode?: string;

  /** Updated aliases */
  aliases?: string[];

  /** Updated active status */
  isActive?: boolean;
}

/**
 * Emoticon search filters
 */
export interface EmoticonSearchFilters {
  /** Search query (name, tags, shortcode) */
  query?: string;

  /** Filter by pack ID */
  packId?: string;

  /** Filter by category */
  category?: EmoticonCategory;

  /** Filter by animated status */
  isAnimated?: boolean;

  /** Filter by active status */
  isActive?: boolean;

  /** Sort by usage count */
  sortByUsage?: boolean;
}

/**
 * Emoticon pack search filters
 */
export interface EmoticonPackSearchFilters {
  /** Search query (name, author, description) */
  query?: string;

  /** Filter by pack type */
  type?: EmoticonPackType;

  /** Filter by status */
  status?: EmoticonPackStatus;

  /** Filter by category */
  category?: EmoticonCategory;

  /** Filter by featured status */
  isFeatured?: boolean;

  /** Sort by popularity */
  sortByPopularity?: boolean;

  /** Sort by rating */
  sortByRating?: boolean;

  /** Sort by newest */
  sortByNewest?: boolean;
}

/**
 * Emoticon pack with emoticons
 */
export interface EmoticonPackWithEmoticons extends EmoticonPack {
  /** Emoticons in this pack */
  emoticons: Emoticon[];
}

/**
 * Emoticon pack rating
 */
export interface EmoticonPackRating {
  /** Rating ID */
  id: string;

  /** Pack ID */
  packId: string;

  /** User ID who rated */
  userId: string;

  /** Rating value (1-5) */
  rating: number;

  /** Optional review text */
  review?: string;

  /** Rating timestamp */
  createdAt: Date;

  /** Last update timestamp */
  updatedAt: Date;
}

/**
 * Create pack rating request
 */
export interface CreatePackRating {
  /** Pack ID */
  packId: string;

  /** Rating (1-5) */
  rating: number;

  /** Review text */
  review?: string;
}
