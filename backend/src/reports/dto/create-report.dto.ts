import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, IsNumber } from 'class-validator';
import { ReportType, ReportReason } from '../../common/enums/report-type.enum';

export class CreateReportDto {
  @ApiProperty({ enum: ReportType, example: ReportType.USER })
  @IsEnum(ReportType)
  type: ReportType;

  @ApiProperty({ enum: ReportReason, example: ReportReason.SPAM })
  @IsEnum(ReportReason)
  reason: ReportReason;

  @ApiPropertyOptional({ example: 'This user is spamming the chat' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: 123 })
  @IsOptional()
  @IsNumber()
  reportedUserId?: number;

  @ApiPropertyOptional({ example: 456 })
  @IsOptional()
  @IsNumber()
  reportedEmoticonId?: number;

  @ApiPropertyOptional({ example: '507f1f77bcf86cd799439011' })
  @IsOptional()
  @IsString()
  reportedMessageId?: string;

  @ApiPropertyOptional({ example: 789 })
  @IsOptional()
  @IsNumber()
  reportedChatRoomId?: number;
}
