import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { UsersModule } from '../users/users.module';
import { ReportsModule } from '../reports/reports.module';
import { EmoticonsModule } from '../emoticons/emoticons.module';

@Module({
  imports: [UsersModule, ReportsModule, EmoticonsModule],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
