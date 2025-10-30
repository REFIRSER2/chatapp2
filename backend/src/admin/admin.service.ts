import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { ReportsService } from '../reports/reports.service';
import { EmoticonsService } from '../emoticons/emoticons.service';

@Injectable()
export class AdminService {
  constructor(
    private readonly usersService: UsersService,
    private readonly reportsService: ReportsService,
    private readonly emoticonsService: EmoticonsService,
  ) {}

  async getDashboardStats() {
    const users = await this.usersService.findAll();
    const reports = await this.reportsService.getStatistics();
    const popularEmoticons = await this.emoticonsService.getPopular(5);

    return {
      users: {
        total: users.length,
        active: users.filter((u) => u.isActive).length,
        verified: users.filter((u) => u.isEmailVerified || u.isPhoneVerified).length,
      },
      reports,
      emoticons: {
        popular: popularEmoticons,
      },
      timestamp: new Date().toISOString(),
    };
  }

  async getSystemHealth() {
    return {
      status: 'healthy',
      database: 'connected',
      cache: 'connected',
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      timestamp: new Date().toISOString(),
    };
  }

  async getUserActivity(days = 7) {
    // This would typically query user login activity
    // For now, returning a placeholder
    return {
      period: `Last ${days} days`,
      activeUsers: [],
      newRegistrations: [],
      timestamp: new Date().toISOString(),
    };
  }
}
