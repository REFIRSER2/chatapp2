import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { ChatRoom } from './entities/chat-room.entity';
import { CreateChatRoomDto } from './dto/create-chat-room.dto';
import { UpdateChatRoomDto } from './dto/update-chat-room.dto';
import { ChatType } from '../common/enums/chat-type.enum';
import { UsersService } from '../users/users.service';

@Injectable()
export class ChatService {
  constructor(
    @InjectRepository(ChatRoom)
    private readonly chatRoomRepository: Repository<ChatRoom>,
    private readonly usersService: UsersService,
  ) {}

  async create(createChatRoomDto: CreateChatRoomDto, creatorId: number): Promise<ChatRoom> {
    const { memberIds, type, name, description } = createChatRoomDto;

    // Validate chat room type
    if (type === ChatType.ONE_TO_ONE && memberIds.length !== 1) {
      throw new BadRequestException('One-to-one chat must have exactly 2 members (you + 1 other)');
    }

    // Check if one-to-one chat already exists
    if (type === ChatType.ONE_TO_ONE) {
      const existingChat = await this.findOneToOneChatRoom(creatorId, memberIds[0]);
      if (existingChat) {
        return existingChat;
      }
    }

    // Get member users
    const members = await this.usersService.findAll();
    const selectedMembers = members.filter((user) =>
      memberIds.includes(user.id) || user.id === creatorId
    );

    const chatRoom = this.chatRoomRepository.create({
      name,
      description,
      type,
      creatorId,
      members: selectedMembers,
    });

    return this.chatRoomRepository.save(chatRoom);
  }

  async findAll(userId: number): Promise<ChatRoom[]> {
    return this.chatRoomRepository
      .createQueryBuilder('chatRoom')
      .leftJoinAndSelect('chatRoom.members', 'members')
      .leftJoinAndSelect('chatRoom.creator', 'creator')
      .where('members.id = :userId', { userId })
      .orderBy('chatRoom.lastMessageAt', 'DESC')
      .getMany();
  }

  async findOne(id: number): Promise<ChatRoom> {
    const chatRoom = await this.chatRoomRepository.findOne({
      where: { id },
      relations: ['members', 'creator'],
    });

    if (!chatRoom) {
      throw new NotFoundException('Chat room not found');
    }

    return chatRoom;
  }

  async findOneToOneChatRoom(userId1: number, userId2: number): Promise<ChatRoom | null> {
    const chatRooms = await this.chatRoomRepository
      .createQueryBuilder('chatRoom')
      .leftJoinAndSelect('chatRoom.members', 'members')
      .where('chatRoom.type = :type', { type: ChatType.ONE_TO_ONE })
      .getMany();

    for (const chatRoom of chatRooms) {
      const memberIds = chatRoom.members.map((m) => m.id);
      if (
        memberIds.length === 2 &&
        memberIds.includes(userId1) &&
        memberIds.includes(userId2)
      ) {
        return chatRoom;
      }
    }

    return null;
  }

  async update(id: number, updateChatRoomDto: UpdateChatRoomDto): Promise<ChatRoom> {
    const chatRoom = await this.findOne(id);
    Object.assign(chatRoom, updateChatRoomDto);
    return this.chatRoomRepository.save(chatRoom);
  }

  async addMembers(id: number, memberIds: number[]): Promise<ChatRoom> {
    const chatRoom = await this.findOne(id);

    if (chatRoom.type === ChatType.ONE_TO_ONE) {
      throw new BadRequestException('Cannot add members to one-to-one chat');
    }

    const members = await this.usersService.findAll();
    const newMembers = members.filter((user) => memberIds.includes(user.id));

    chatRoom.members = [...chatRoom.members, ...newMembers];
    return this.chatRoomRepository.save(chatRoom);
  }

  async removeMembers(id: number, memberIds: number[]): Promise<ChatRoom> {
    const chatRoom = await this.findOne(id);

    if (chatRoom.type === ChatType.ONE_TO_ONE) {
      throw new BadRequestException('Cannot remove members from one-to-one chat');
    }

    chatRoom.members = chatRoom.members.filter((member) => !memberIds.includes(member.id));
    return this.chatRoomRepository.save(chatRoom);
  }

  async leave(id: number, userId: number): Promise<void> {
    const chatRoom = await this.findOne(id);
    chatRoom.members = chatRoom.members.filter((member) => member.id !== userId);
    await this.chatRoomRepository.save(chatRoom);
  }

  async remove(id: number): Promise<void> {
    const chatRoom = await this.findOne(id);
    await this.chatRoomRepository.remove(chatRoom);
  }

  async updateLastMessageTime(id: number): Promise<void> {
    await this.chatRoomRepository.update(id, { lastMessageAt: new Date() });
  }
}
