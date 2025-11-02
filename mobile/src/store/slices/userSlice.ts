import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { User, Profile, UserStatus } from '@/types';
import { api } from '@/services';

interface UserState {
  profile: Profile | null;
  users: { [key: string]: User };
  isLoading: boolean;
  error: string | null;
}

const initialState: UserState = {
  profile: null,
  users: {},
  isLoading: false,
  error: null,
};

// Async thunks
export const fetchProfile = createAsyncThunk(
  'user/fetchProfile',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/users/profile');
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch profile');
    }
  }
);

export const updateProfile = createAsyncThunk(
  'user/updateProfile',
  async (
    data: {
      nickname?: string;
      statusMessage?: string;
      bio?: string;
      avatar?: string;
    },
    { rejectWithValue }
  ) => {
    try {
      const response = await api.patch('/users/profile', data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update profile');
    }
  }
);

export const updateStatus = createAsyncThunk(
  'user/updateStatus',
  async (status: UserStatus, { rejectWithValue }) => {
    try {
      const response = await api.patch('/users/status', { status });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update status');
    }
  }
);

export const fetchUser = createAsyncThunk(
  'user/fetchUser',
  async (userId: string, { rejectWithValue }) => {
    try {
      const response = await api.get(`/users/${userId}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch user');
    }
  }
);

export const searchUsers = createAsyncThunk(
  'user/searchUsers',
  async (query: string, { rejectWithValue }) => {
    try {
      const response = await api.get(`/users/search?q=${query}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to search users');
    }
  }
);

export const uploadAvatar = createAsyncThunk(
  'user/uploadAvatar',
  async (file: any, { rejectWithValue }) => {
    try {
      const response = await api.uploadFile('/users/avatar', file);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to upload avatar');
    }
  }
);

// Slice
const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setProfile: (state, action: PayloadAction<Profile>) => {
      state.profile = action.payload;
    },
    updateUserStatus: (
      state,
      action: PayloadAction<{ userId: string; status: UserStatus }>
    ) => {
      const { userId, status } = action.payload;
      if (state.users[userId]) {
        state.users[userId].status = status;
      }
      if (state.profile && state.profile.id === userId) {
        state.profile.status = status;
      }
    },
    addUser: (state, action: PayloadAction<User>) => {
      const user = action.payload;
      state.users[user.id] = user;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch profile
    builder.addCase(fetchProfile.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(fetchProfile.fulfilled, (state, action) => {
      state.isLoading = false;
      state.profile = action.payload;
    });
    builder.addCase(fetchProfile.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    // Update profile
    builder.addCase(updateProfile.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(updateProfile.fulfilled, (state, action) => {
      state.isLoading = false;
      state.profile = action.payload;
    });
    builder.addCase(updateProfile.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    // Update status
    builder.addCase(updateStatus.fulfilled, (state, action) => {
      if (state.profile) {
        state.profile.status = action.payload.status;
      }
    });

    // Fetch user
    builder.addCase(fetchUser.fulfilled, (state, action) => {
      const user = action.payload;
      state.users[user.id] = user;
    });

    // Search users
    builder.addCase(searchUsers.fulfilled, (state, action) => {
      const users = action.payload as User[];
      users.forEach((user) => {
        state.users[user.id] = user;
      });
    });

    // Upload avatar
    builder.addCase(uploadAvatar.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(uploadAvatar.fulfilled, (state, action) => {
      state.isLoading = false;
      if (state.profile) {
        state.profile.avatar = action.payload.avatar;
      }
    });
    builder.addCase(uploadAvatar.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });
  },
});

export const { setProfile, updateUserStatus, addUser, clearError } = userSlice.actions;
export default userSlice.reducer;
