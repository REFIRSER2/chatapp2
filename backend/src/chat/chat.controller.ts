import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ChatService } from './chat.service';
import { CreateChatRoomDto } from './dto/create-chat-room.dto';
import { UpdateChatRoomDto } from './dto/update-chat-room.dto';
import { AddMembersDto } from './dto/add-members.dto';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { CurrentUser } from '../decorators/current-user.decorator';
import { User } from '../users/entities/user.entity';

@ApiTags('Chat')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard)
@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new chat room' })
  @ApiResponse({ status: 201, description: 'Chat room created successfully' })
  create(@Body() createChatRoomDto: CreateChatRoomDto, @CurrentUser() user: User) {
    return this.chatService.create(createChatRoomDto, user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Get all chat rooms for current user' })
  @ApiResponse({ status: 200, description: 'Returns all chat rooms' })
  findAll(@CurrentUser() user: User) {
    return this.chatService.findAll(user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get chat room by ID' })
  @ApiResponse({ status: 200, description: 'Returns chat room' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.chatService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update chat room' })
  @ApiResponse({ status: 200, description: 'Chat room updated successfully' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateChatRoomDto: UpdateChatRoomDto,
  ) {
    return this.chatService.update(id, updateChatRoomDto);
  }

  @Post(':id/members')
  @ApiOperation({ summary: 'Add members to chat room' })
  @ApiResponse({ status: 200, description: 'Members added successfully' })
  addMembers(@Param('id', ParseIntPipe) id: number, @Body() addMembersDto: AddMembersDto) {
    return this.chatService.addMembers(id, addMembersDto.memberIds);
  }

  @Delete(':id/members')
  @ApiOperation({ summary: 'Remove members from chat room' })
  @ApiResponse({ status: 200, description: 'Members removed successfully' })
  removeMembers(@Param('id', ParseIntPipe) id: number, @Body() addMembersDto: AddMembersDto) {
    return this.chatService.removeMembers(id, addMembersDto.memberIds);
  }

  @Post(':id/leave')
  @ApiOperation({ summary: 'Leave chat room' })
  @ApiResponse({ status: 200, description: 'Left chat room successfully' })
  leave(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: User) {
    return this.chatService.leave(id, user.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete chat room' })
  @ApiResponse({ status: 200, description: 'Chat room deleted successfully' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.chatService.remove(id);
  }
}
