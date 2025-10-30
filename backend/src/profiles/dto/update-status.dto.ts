import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';
import { UserStatus } from '../../common/enums/user-status.enum';

export class UpdateStatusDto {
  @ApiProperty({ enum: UserStatus, example: UserStatus.ONLINE })
  @IsEnum(UserStatus)
  status: UserStatus;
}
