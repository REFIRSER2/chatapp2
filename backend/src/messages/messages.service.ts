import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Message, MessageDocument } from './schemas/message.schema';
import { CreateMessageDto } from './dto/create-message.dto';
import { UpdateMessageDto } from './dto/update-message.dto';
import { ChatService } from '../chat/chat.service';

@Injectable()
export class MessagesService {
  constructor(
    @InjectModel(Message.name)
    private readonly messageModel: Model<MessageDocument>,
    private readonly chatService: ChatService,
  ) {}

  async create(createMessageDto: CreateMessageDto): Promise<Message> {
    const message = new this.messageModel(createMessageDto);
    const savedMessage = await message.save();

    // Update chat room's last message time
    await this.chatService.updateLastMessageTime(createMessageDto.chatRoomId);

    return savedMessage;
  }

  async findAll(chatRoomId: number, page = 1, limit = 50): Promise<Message[]> {
    const skip = (page - 1) * limit;

    return this.messageModel
      .find({ chatRoomId, isDeleted: false })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .exec();
  }

  async findOne(id: string): Promise<Message> {
    const message = await this.messageModel.findById(id).exec();

    if (!message) {
      throw new NotFoundException('Message not found');
    }

    return message;
  }

  async update(id: string, updateMessageDto: UpdateMessageDto): Promise<Message> {
    const message = await this.messageModel
      .findByIdAndUpdate(
        id,
        { ...updateMessageDto, isEdited: true },
        { new: true },
      )
      .exec();

    if (!message) {
      throw new NotFoundException('Message not found');
    }

    return message;
  }

  async softDelete(id: string): Promise<Message> {
    const message = await this.messageModel
      .findByIdAndUpdate(
        id,
        { isDeleted: true, deletedAt: new Date() },
        { new: true },
      )
      .exec();

    if (!message) {
      throw new NotFoundException('Message not found');
    }

    return message;
  }

  async remove(id: string): Promise<void> {
    const result = await this.messageModel.findByIdAndDelete(id).exec();

    if (!result) {
      throw new NotFoundException('Message not found');
    }
  }

  async markAsRead(id: string, userId: number): Promise<Message | null> {
    const message = await this.findOne(id);

    if (!message.readBy.includes(userId)) {
      message.readBy.push(userId);
      return this.messageModel
        .findByIdAndUpdate(id, { readBy: message.readBy }, { new: true })
        .exec();
    }

    return message;
  }

  async addReaction(id: string, reaction: string): Promise<Message | null> {
    const message = await this.findOne(id);

    if (!message.reactions.includes(reaction)) {
      message.reactions.push(reaction);
      return this.messageModel
        .findByIdAndUpdate(id, { reactions: message.reactions }, { new: true })
        .exec();
    }

    return message;
  }

  async removeReaction(id: string, reaction: string): Promise<Message | null> {
    const message = await this.findOne(id);

    message.reactions = message.reactions.filter((r) => r !== reaction);
    return this.messageModel
      .findByIdAndUpdate(id, { reactions: message.reactions }, { new: true })
      .exec();
  }

  async searchMessages(chatRoomId: number, query: string): Promise<Message[]> {
    return this.messageModel
      .find({
        chatRoomId,
        isDeleted: false,
        content: { $regex: query, $options: 'i' },
      })
      .sort({ createdAt: -1 })
      .limit(50)
      .exec();
  }

  async getUnreadCount(chatRoomId: number, userId: number): Promise<number> {
    return this.messageModel
      .countDocuments({
        chatRoomId,
        isDeleted: false,
        readBy: { $ne: userId },
        senderId: { $ne: userId },
      })
      .exec();
  }
}
