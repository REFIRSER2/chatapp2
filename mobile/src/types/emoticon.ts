export interface Emoticon {
  id: string;
  name: string;
  imageUrl: string;
  thumbnailUrl?: string;
  tags: string[];
  categoryId: string;
  userId: string;
  isPublic: boolean;
  downloadCount: number;
  likeCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface EmoticonCategory {
  id: string;
  name: string;
  icon?: string;
  order: number;
}

export interface EmoticonPack {
  id: string;
  name: string;
  description?: string;
  coverImage: string;
  emoticons: Emoticon[];
  author: string;
  isPublic: boolean;
  isPremium: boolean;
  price?: number;
  downloadCount: number;
  rating: number;
  createdAt: string;
  updatedAt: string;
}

export interface UserEmoticonLibrary {
  ownedPacks: string[];
  favoriteEmoticons: string[];
  recentEmoticons: string[];
}

export interface EmoticonState {
  categories: EmoticonCategory[];
  packs: { [key: string]: EmoticonPack };
  userLibrary: UserEmoticonLibrary;
  isLoading: boolean;
  error: string | null;
}
