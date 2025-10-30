import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MulterModule } from '@nestjs/platform-express';
import { EmoticonsController } from './emoticons.controller';
import { EmoticonsService } from './emoticons.service';
import { Emoticon } from './entities/emoticon.entity';
import { multerConfig } from '../config/multer.config';

@Module({
  imports: [
    TypeOrmModule.forFeature([Emoticon]),
    MulterModule.register(multerConfig),
  ],
  controllers: [EmoticonsController],
  providers: [EmoticonsService],
  exports: [EmoticonsService],
})
export class EmoticonsModule {}
