import { PartialType } from '@nestjs/swagger';
import { CreateEmoticonDto } from './create-emoticon.dto';

export class UpdateEmoticonDto extends PartialType(CreateEmoticonDto) {}
