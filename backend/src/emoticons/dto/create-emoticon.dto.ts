import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsBoolean, IsArray, IsNumber } from 'class-validator';

export class CreateEmoticonDto {
  @ApiProperty({ example: 'Happy Face' })
  @IsString()
  name: string;

  @ApiProperty({ example: '/uploads/emoticons/happy-face.png' })
  @IsString()
  imageUrl: string;

  @ApiPropertyOptional({ example: '/uploads/emoticons/thumbs/happy-face.png' })
  @IsOptional()
  @IsString()
  thumbnailUrl?: string;

  @ApiPropertyOptional({ example: 'A happy smiling face emoticon' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ default: true })
  @IsOptional()
  @IsBoolean()
  isPublic?: boolean;

  @ApiPropertyOptional({ example: ['happy', 'smile', 'joy'] })
  @IsOptional()
  @IsArray()
  tags?: string[];

  @ApiPropertyOptional({ example: 'Emotions' })
  @IsOptional()
  @IsString()
  category?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  fileSize?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  mimeType?: string;
}
