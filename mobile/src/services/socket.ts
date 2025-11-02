import io, { Socket } from 'socket.io-client';
import { SOCKET_URL } from '@env';
import { storage } from './storage';
import { Message, TypingEvent, ReadReceipt } from '@/types';

type SocketEventCallback = (...args: any[]) => void;

class SocketService {
  private socket: Socket | null = null;
  private eventHandlers: Map<string, Set<SocketEventCallback>> = new Map();

  async connect(): Promise<void> {
    if (this.socket?.connected) {
      return;
    }

    const token = await storage.getAccessToken();
    if (!token) {
      throw new Error('No access token available');
    }

    this.socket = io(SOCKET_URL || 'http://localhost:3000', {
      auth: {
        token,
      },
      transports: ['websocket'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    this.setupDefaultListeners();
  }

  private setupDefaultListeners(): void {
    if (!this.socket) return;

    this.socket.on('connect', () => {
      console.log('Socket connected');
    });

    this.socket.on('disconnect', (reason) => {
      console.log('Socket disconnected:', reason);
    });

    this.socket.on('error', (error) => {
      console.error('Socket error:', error);
    });

    this.socket.on('reconnect', (attemptNumber) => {
      console.log('Socket reconnected after', attemptNumber, 'attempts');
    });
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.eventHandlers.clear();
    }
  }

  // Event listeners
  on(event: string, callback: SocketEventCallback): void {
    if (!this.socket) return;

    if (!this.eventHandlers.has(event)) {
      this.eventHandlers.set(event, new Set());
    }

    this.eventHandlers.get(event)?.add(callback);
    this.socket.on(event, callback);
  }

  off(event: string, callback?: SocketEventCallback): void {
    if (!this.socket) return;

    if (callback) {
      this.eventHandlers.get(event)?.delete(callback);
      this.socket.off(event, callback);
    } else {
      this.eventHandlers.delete(event);
      this.socket.off(event);
    }
  }

  // Emit events
  emit(event: string, data?: any): void {
    if (!this.socket?.connected) {
      console.warn('Socket not connected');
      return;
    }

    this.socket.emit(event, data);
  }

  // Chat events
  joinChat(chatId: string): void {
    this.emit('chat:join', { chatId });
  }

  leaveChat(chatId: string): void {
    this.emit('chat:leave', { chatId });
  }

  sendMessage(message: Partial<Message>): void {
    this.emit('message:send', message);
  }

  sendTyping(chatId: string, isTyping: boolean): void {
    this.emit('typing:send', { chatId, isTyping });
  }

  sendReadReceipt(messageId: string, chatId: string): void {
    this.emit('message:read', { messageId, chatId });
  }

  // Listen to chat events
  onNewMessage(callback: (message: Message) => void): void {
    this.on('message:new', callback);
  }

  onMessageUpdate(callback: (message: Message) => void): void {
    this.on('message:update', callback);
  }

  onMessageDelete(callback: (messageId: string) => void): void {
    this.on('message:delete', callback);
  }

  onTyping(callback: (event: TypingEvent) => void): void {
    this.on('typing:update', callback);
  }

  onReadReceipt(callback: (receipt: ReadReceipt) => void): void {
    this.on('message:receipt', callback);
  }

  onUserStatusChange(
    callback: (data: { userId: string; status: string }) => void
  ): void {
    this.on('user:status', callback);
  }

  // Cleanup
  removeAllListeners(): void {
    this.eventHandlers.forEach((callbacks, event) => {
      callbacks.forEach((callback) => {
        this.socket?.off(event, callback);
      });
    });
    this.eventHandlers.clear();
  }

  get isConnected(): boolean {
    return this.socket?.connected || false;
  }
}

export const socket = new SocketService();
export default socket;
