import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { ChatState, Chat, Message, MessageType } from '@/types';
import { api } from '@/services';

const initialState: ChatState = {
  chats: {},
  messages: {},
  activeChat: null,
  isLoading: false,
  error: null,
};

// Async thunks
export const fetchChats = createAsyncThunk(
  'chat/fetchChats',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/chats');
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch chats');
    }
  }
);

export const fetchMessages = createAsyncThunk(
  'chat/fetchMessages',
  async (chatId: string, { rejectWithValue }) => {
    try {
      const response = await api.get(`/chats/${chatId}/messages`);
      return { chatId, messages: response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch messages');
    }
  }
);

export const sendMessage = createAsyncThunk(
  'chat/sendMessage',
  async (
    data: {
      chatId: string;
      content: string;
      type: MessageType;
      metadata?: any;
    },
    { rejectWithValue }
  ) => {
    try {
      const response = await api.post(`/chats/${data.chatId}/messages`, data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to send message');
    }
  }
);

export const createDirectChat = createAsyncThunk(
  'chat/createDirectChat',
  async (userId: string, { rejectWithValue }) => {
    try {
      const response = await api.post('/chats/direct', { userId });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create chat');
    }
  }
);

export const createGroupChat = createAsyncThunk(
  'chat/createGroupChat',
  async (
    data: { name: string; participants: string[]; avatar?: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await api.post('/chats/group', data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create group');
    }
  }
);

export const deleteMessage = createAsyncThunk(
  'chat/deleteMessage',
  async (
    { chatId, messageId }: { chatId: string; messageId: string },
    { rejectWithValue }
  ) => {
    try {
      await api.delete(`/chats/${chatId}/messages/${messageId}`);
      return { chatId, messageId };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete message');
    }
  }
);

// Slice
const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setActiveChat: (state, action: PayloadAction<string | null>) => {
      state.activeChat = action.payload;
    },
    addMessage: (state, action: PayloadAction<Message>) => {
      const message = action.payload;
      if (!state.messages[message.chatId]) {
        state.messages[message.chatId] = [];
      }
      state.messages[message.chatId].push(message);

      // Update last message in chat
      if (state.chats[message.chatId]) {
        state.chats[message.chatId].lastMessage = message;
        state.chats[message.chatId].updatedAt = message.createdAt;
      }
    },
    updateMessage: (state, action: PayloadAction<Message>) => {
      const message = action.payload;
      const chatMessages = state.messages[message.chatId];
      if (chatMessages) {
        const index = chatMessages.findIndex((m) => m.id === message.id);
        if (index !== -1) {
          chatMessages[index] = message;
        }
      }
    },
    removeMessage: (
      state,
      action: PayloadAction<{ chatId: string; messageId: string }>
    ) => {
      const { chatId, messageId } = action.payload;
      const chatMessages = state.messages[chatId];
      if (chatMessages) {
        state.messages[chatId] = chatMessages.filter((m) => m.id !== messageId);
      }
    },
    updateChat: (state, action: PayloadAction<Chat>) => {
      const chat = action.payload;
      state.chats[chat.id] = chat;
    },
    incrementUnreadCount: (state, action: PayloadAction<string>) => {
      const chatId = action.payload;
      if (state.chats[chatId]) {
        state.chats[chatId].unreadCount += 1;
      }
    },
    clearUnreadCount: (state, action: PayloadAction<string>) => {
      const chatId = action.payload;
      if (state.chats[chatId]) {
        state.chats[chatId].unreadCount = 0;
      }
    },
    setTyping: (
      state,
      action: PayloadAction<{ chatId: string; userId: string; isTyping: boolean }>
    ) => {
      const { chatId, userId, isTyping } = action.payload;
      if (state.chats[chatId]) {
        const typingUsers = state.chats[chatId].isTyping || [];
        if (isTyping) {
          if (!typingUsers.includes(userId)) {
            state.chats[chatId].isTyping = [...typingUsers, userId];
          }
        } else {
          state.chats[chatId].isTyping = typingUsers.filter((id) => id !== userId);
        }
      }
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch chats
    builder.addCase(fetchChats.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(fetchChats.fulfilled, (state, action) => {
      state.isLoading = false;
      const chats = action.payload as Chat[];
      chats.forEach((chat) => {
        state.chats[chat.id] = chat;
      });
    });
    builder.addCase(fetchChats.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    // Fetch messages
    builder.addCase(fetchMessages.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(fetchMessages.fulfilled, (state, action) => {
      state.isLoading = false;
      const { chatId, messages } = action.payload;
      state.messages[chatId] = messages;
    });
    builder.addCase(fetchMessages.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    // Send message
    builder.addCase(sendMessage.fulfilled, (state, action) => {
      const message = action.payload as Message;
      if (!state.messages[message.chatId]) {
        state.messages[message.chatId] = [];
      }
      state.messages[message.chatId].push(message);
    });

    // Create chats
    builder.addCase(createDirectChat.fulfilled, (state, action) => {
      const chat = action.payload as Chat;
      state.chats[chat.id] = chat;
    });
    builder.addCase(createGroupChat.fulfilled, (state, action) => {
      const chat = action.payload as Chat;
      state.chats[chat.id] = chat;
    });

    // Delete message
    builder.addCase(deleteMessage.fulfilled, (state, action) => {
      const { chatId, messageId } = action.payload;
      const chatMessages = state.messages[chatId];
      if (chatMessages) {
        state.messages[chatId] = chatMessages.filter((m) => m.id !== messageId);
      }
    });
  },
});

export const {
  setActiveChat,
  addMessage,
  updateMessage,
  removeMessage,
  updateChat,
  incrementUnreadCount,
  clearUnreadCount,
  setTyping,
  clearError,
} = chatSlice.actions;

export default chatSlice.reducer;
