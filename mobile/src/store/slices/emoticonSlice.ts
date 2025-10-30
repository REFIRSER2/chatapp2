import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { EmoticonState, EmoticonPack, Emoticon, EmoticonCategory } from '@/types';
import { api } from '@/services';

const initialState: EmoticonState = {
  categories: [],
  packs: {},
  userLibrary: {
    ownedPacks: [],
    favoriteEmoticons: [],
    recentEmoticons: [],
  },
  isLoading: false,
  error: null,
};

// Async thunks
export const fetchCategories = createAsyncThunk(
  'emoticon/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/emoticons/categories');
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch categories'
      );
    }
  }
);

export const fetchPacks = createAsyncThunk(
  'emoticon/fetchPacks',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/emoticons/packs');
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch packs');
    }
  }
);

export const fetchPackById = createAsyncThunk(
  'emoticon/fetchPackById',
  async (packId: string, { rejectWithValue }) => {
    try {
      const response = await api.get(`/emoticons/packs/${packId}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch pack');
    }
  }
);

export const fetchUserLibrary = createAsyncThunk(
  'emoticon/fetchUserLibrary',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/emoticons/library');
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch library'
      );
    }
  }
);

export const uploadEmoticon = createAsyncThunk(
  'emoticon/uploadEmoticon',
  async (
    data: {
      file: any;
      name: string;
      tags: string[];
      categoryId: string;
      isPublic: boolean;
    },
    { rejectWithValue }
  ) => {
    try {
      const response = await api.uploadFile('/emoticons/upload', data.file);
      const emoticon = await api.post('/emoticons', {
        imageUrl: response.data.url,
        name: data.name,
        tags: data.tags,
        categoryId: data.categoryId,
        isPublic: data.isPublic,
      });
      return emoticon.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to upload emoticon'
      );
    }
  }
);

export const downloadPack = createAsyncThunk(
  'emoticon/downloadPack',
  async (packId: string, { rejectWithValue }) => {
    try {
      const response = await api.post(`/emoticons/packs/${packId}/download`);
      return { packId, data: response.data };
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to download pack'
      );
    }
  }
);

export const toggleFavorite = createAsyncThunk(
  'emoticon/toggleFavorite',
  async (emoticonId: string, { rejectWithValue }) => {
    try {
      const response = await api.post(`/emoticons/${emoticonId}/favorite`);
      return { emoticonId, isFavorite: response.data.isFavorite };
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to toggle favorite'
      );
    }
  }
);

// Slice
const emoticonSlice = createSlice({
  name: 'emoticon',
  initialState,
  reducers: {
    addRecentEmoticon: (state, action: PayloadAction<string>) => {
      const emoticonId = action.payload;
      const recent = state.userLibrary.recentEmoticons.filter(
        (id) => id !== emoticonId
      );
      state.userLibrary.recentEmoticons = [emoticonId, ...recent].slice(0, 20);
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch categories
    builder.addCase(fetchCategories.fulfilled, (state, action) => {
      state.categories = action.payload;
    });

    // Fetch packs
    builder.addCase(fetchPacks.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(fetchPacks.fulfilled, (state, action) => {
      state.isLoading = false;
      const packs = action.payload as EmoticonPack[];
      packs.forEach((pack) => {
        state.packs[pack.id] = pack;
      });
    });
    builder.addCase(fetchPacks.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    // Fetch pack by ID
    builder.addCase(fetchPackById.fulfilled, (state, action) => {
      const pack = action.payload as EmoticonPack;
      state.packs[pack.id] = pack;
    });

    // Fetch user library
    builder.addCase(fetchUserLibrary.fulfilled, (state, action) => {
      state.userLibrary = action.payload;
    });

    // Upload emoticon
    builder.addCase(uploadEmoticon.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(uploadEmoticon.fulfilled, (state, action) => {
      state.isLoading = false;
    });
    builder.addCase(uploadEmoticon.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    // Download pack
    builder.addCase(downloadPack.fulfilled, (state, action) => {
      const { packId } = action.payload;
      if (!state.userLibrary.ownedPacks.includes(packId)) {
        state.userLibrary.ownedPacks.push(packId);
      }
      if (state.packs[packId]) {
        state.packs[packId].downloadCount += 1;
      }
    });

    // Toggle favorite
    builder.addCase(toggleFavorite.fulfilled, (state, action) => {
      const { emoticonId, isFavorite } = action.payload;
      if (isFavorite) {
        if (!state.userLibrary.favoriteEmoticons.includes(emoticonId)) {
          state.userLibrary.favoriteEmoticons.push(emoticonId);
        }
      } else {
        state.userLibrary.favoriteEmoticons =
          state.userLibrary.favoriteEmoticons.filter((id) => id !== emoticonId);
      }
    });
  },
});

export const { addRecentEmoticon, clearError } = emoticonSlice.actions;
export default emoticonSlice.reducer;
