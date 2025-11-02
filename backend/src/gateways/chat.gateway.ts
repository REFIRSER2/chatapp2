import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';

interface MessagePayload {
  chatRoomId: number;
  content: string;
  type: string;
  senderId: number;
}

interface TypingPayload {
  chatRoomId: number;
  userId: number;
  isTyping: boolean;
}

interface OnlineStatusPayload {
  userId: number;
  status: string;
}

@WebSocketGateway({
  cors: {
    origin: process.env.SOCKET_IO_CORS_ORIGIN?.split(',') || '*',
    credentials: true,
  },
  namespace: '/chat',
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private connectedUsers: Map<number, string> = new Map();

  handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`);

    // Extract user ID from handshake or auth
    const userId = this.getUserIdFromSocket(client);
    if (userId) {
      this.connectedUsers.set(userId, client.id);
      this.broadcastOnlineStatus(userId, 'online');
    }
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);

    const userId = this.getUserIdFromSocket(client);
    if (userId) {
      this.connectedUsers.delete(userId);
      this.broadcastOnlineStatus(userId, 'offline');
    }
  }

  @SubscribeMessage('joinRoom')
  handleJoinRoom(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { chatRoomId: number },
  ) {
    client.join(`room_${data.chatRoomId}`);
    return { success: true, message: `Joined room ${data.chatRoomId}` };
  }

  @SubscribeMessage('leaveRoom')
  handleLeaveRoom(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { chatRoomId: number },
  ) {
    client.leave(`room_${data.chatRoomId}`);
    return { success: true, message: `Left room ${data.chatRoomId}` };
  }

  @SubscribeMessage('sendMessage')
  handleMessage(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: MessagePayload,
  ) {
    // Broadcast message to all users in the room
    this.server.to(`room_${data.chatRoomId}`).emit('newMessage', {
      ...data,
      timestamp: new Date().toISOString(),
    });

    return { success: true };
  }

  @SubscribeMessage('typing')
  handleTyping(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: TypingPayload,
  ) {
    // Broadcast typing status to other users in the room
    client.to(`room_${data.chatRoomId}`).emit('userTyping', {
      userId: data.userId,
      isTyping: data.isTyping,
    });
  }

  @SubscribeMessage('messageRead')
  handleMessageRead(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { messageId: string; userId: number; chatRoomId: number },
  ) {
    // Broadcast read receipt to sender
    this.server.to(`room_${data.chatRoomId}`).emit('messageReadReceipt', {
      messageId: data.messageId,
      userId: data.userId,
      timestamp: new Date().toISOString(),
    });
  }

  // Utility methods
  private getUserIdFromSocket(client: Socket): number | null {
    // Extract user ID from socket handshake or authentication
    // This is a placeholder implementation
    const userId = client.handshake.auth?.userId || client.handshake.query?.userId;
    return userId ? parseInt(userId as string) : null;
  }

  private broadcastOnlineStatus(userId: number, status: string) {
    this.server.emit('userStatusChanged', {
      userId,
      status,
      timestamp: new Date().toISOString(),
    });
  }

  // Public methods that can be called from services
  sendNotification(userId: number, notification: any) {
    const socketId = this.connectedUsers.get(userId);
    if (socketId) {
      this.server.to(socketId).emit('notification', notification);
    }
  }

  broadcastToRoom(roomId: number, event: string, data: any) {
    this.server.to(`room_${roomId}`).emit(event, data);
  }
}
