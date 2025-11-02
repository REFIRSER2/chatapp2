import { ApiProperty } from '@nestjs/swagger';
import { IsArray, ArrayMinSize } from 'class-validator';

export class AddMembersDto {
  @ApiProperty({ example: [2, 3, 4], description: 'Array of user IDs' })
  @IsArray()
  @ArrayMinSize(1)
  memberIds: number[];
}
