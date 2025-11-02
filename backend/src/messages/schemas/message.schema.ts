import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { MessageType } from '../../common/enums/message-type.enum';

export type MessageDocument = Message & Document;

@Schema({ timestamps: true })
export class Message {
  @Prop({ required: true })
  chatRoomId: number;

  @Prop({ required: true })
  senderId: number;

  @Prop({ required: true, enum: MessageType, default: MessageType.TEXT })
  type: MessageType;

  @Prop({ required: true })
  content: string;

  @Prop()
  mediaUrl?: string;

  @Prop()
  thumbnailUrl?: string;

  @Prop({ type: Object })
  metadata?: Record<string, any>;

  @Prop({ default: false })
  isEdited: boolean;

  @Prop({ default: false })
  isDeleted: boolean;

  @Prop()
  deletedAt?: Date;

  @Prop({ type: [Number], default: [] })
  readBy: number[];

  @Prop()
  replyToMessageId?: string;

  @Prop({ type: [String], default: [] })
  reactions: string[];
}

export const MessageSchema = SchemaFactory.createForClass(Message);

// Indexes for better query performance
MessageSchema.index({ chatRoomId: 1, createdAt: -1 });
MessageSchema.index({ senderId: 1 });
