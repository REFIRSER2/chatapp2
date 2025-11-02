import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsBoolean, IsEnum, IsDateString, MinLength } from 'class-validator';
import { UserStatus } from '../../common/enums/user-status.enum';

export class CreateProfileDto {
  @ApiProperty({ example: 'john_doe' })
  @IsString()
  @MinLength(3)
  nickname: string;

  @ApiPropertyOptional({ example: 'Hey there! I am using ChatApp' })
  @IsOptional()
  @IsString()
  statusMessage?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  bio?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  birthDate?: Date;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  country?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  city?: string;

  @ApiPropertyOptional({ default: true })
  @IsOptional()
  @IsBoolean()
  showOnlineStatus?: boolean;

  @ApiPropertyOptional({ default: true })
  @IsOptional()
  @IsBoolean()
  allowFriendRequests?: boolean;

  userId?: number;
}
