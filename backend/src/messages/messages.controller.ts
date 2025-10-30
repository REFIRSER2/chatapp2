import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { MessagesService } from './messages.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { UpdateMessageDto } from './dto/update-message.dto';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { CurrentUser } from '../decorators/current-user.decorator';
import { User } from '../users/entities/user.entity';

@ApiTags('Messages')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard)
@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new message' })
  @ApiResponse({ status: 201, description: 'Message created successfully' })
  create(@Body() createMessageDto: CreateMessageDto, @CurrentUser() user: User) {
    return this.messagesService.create({ ...createMessageDto, senderId: user.id });
  }

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Upload media file' })
  @ApiResponse({ status: 200, description: 'File uploaded successfully' })
  uploadMedia(@UploadedFile() file: Express.Multer.File) {
    return {
      mediaUrl: file.path,
      filename: file.filename,
      mimetype: file.mimetype,
      size: file.size,
    };
  }

  @Get('chat/:chatRoomId')
  @ApiOperation({ summary: 'Get messages for a chat room' })
  @ApiResponse({ status: 200, description: 'Returns messages' })
  findAll(
    @Param('chatRoomId') chatRoomId: number,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.messagesService.findAll(chatRoomId, page, limit);
  }

  @Get('chat/:chatRoomId/unread-count')
  @ApiOperation({ summary: 'Get unread message count' })
  @ApiResponse({ status: 200, description: 'Returns unread count' })
  getUnreadCount(@Param('chatRoomId') chatRoomId: number, @CurrentUser() user: User) {
    return this.messagesService.getUnreadCount(chatRoomId, user.id);
  }

  @Get('chat/:chatRoomId/search')
  @ApiOperation({ summary: 'Search messages in chat room' })
  @ApiResponse({ status: 200, description: 'Returns matching messages' })
  search(@Param('chatRoomId') chatRoomId: number, @Query('q') query: string) {
    return this.messagesService.searchMessages(chatRoomId, query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get message by ID' })
  @ApiResponse({ status: 200, description: 'Returns message' })
  findOne(@Param('id') id: string) {
    return this.messagesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update message' })
  @ApiResponse({ status: 200, description: 'Message updated successfully' })
  update(@Param('id') id: string, @Body() updateMessageDto: UpdateMessageDto) {
    return this.messagesService.update(id, updateMessageDto);
  }

  @Post(':id/read')
  @ApiOperation({ summary: 'Mark message as read' })
  @ApiResponse({ status: 200, description: 'Message marked as read' })
  markAsRead(@Param('id') id: string, @CurrentUser() user: User) {
    return this.messagesService.markAsRead(id, user.id);
  }

  @Post(':id/reactions/:reaction')
  @ApiOperation({ summary: 'Add reaction to message' })
  @ApiResponse({ status: 200, description: 'Reaction added successfully' })
  addReaction(@Param('id') id: string, @Param('reaction') reaction: string) {
    return this.messagesService.addReaction(id, reaction);
  }

  @Delete(':id/reactions/:reaction')
  @ApiOperation({ summary: 'Remove reaction from message' })
  @ApiResponse({ status: 200, description: 'Reaction removed successfully' })
  removeReaction(@Param('id') id: string, @Param('reaction') reaction: string) {
    return this.messagesService.removeReaction(id, reaction);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete message' })
  @ApiResponse({ status: 200, description: 'Message deleted successfully' })
  remove(@Param('id') id: string) {
    return this.messagesService.softDelete(id);
  }
}
