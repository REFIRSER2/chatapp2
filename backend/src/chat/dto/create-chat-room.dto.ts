import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsEnum, IsArray, ArrayMinSize } from 'class-validator';
import { ChatType } from '../../common/enums/chat-type.enum';

export class CreateChatRoomDto {
  @ApiPropertyOptional({ example: 'My Group Chat' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ enum: ChatType, example: ChatType.GROUP })
  @IsEnum(ChatType)
  type: ChatType;

  @ApiPropertyOptional({ example: 'A fun group chat' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: [2, 3, 4], description: 'Array of user IDs to add to chat' })
  @IsArray()
  @ArrayMinSize(1)
  memberIds: number[];
}
