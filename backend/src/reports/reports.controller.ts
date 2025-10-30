import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ReportsService } from './reports.service';
import { CreateReportDto } from './dto/create-report.dto';
import { UpdateReportDto } from './dto/update-report.dto';
import { ReviewReportDto } from './dto/review-report.dto';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { RolesGuard } from '../guards/roles.guard';
import { Roles } from '../decorators/roles.decorator';
import { CurrentUser } from '../decorators/current-user.decorator';
import { User } from '../users/entities/user.entity';
import { ReportStatus } from '../common/enums/report-type.enum';

@ApiTags('Reports')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new report' })
  @ApiResponse({ status: 201, description: 'Report created successfully' })
  create(@Body() createReportDto: CreateReportDto, @CurrentUser() user: User) {
    return this.reportsService.create(createReportDto, user.id);
  }

  @Get()
  @Roles('admin', 'moderator')
  @ApiOperation({ summary: 'Get all reports (Admin/Moderator only)' })
  @ApiResponse({ status: 200, description: 'Returns all reports' })
  findAll(@Query('page') page?: number, @Query('limit') limit?: number, @Query('status') status?: ReportStatus) {
    return this.reportsService.findAll(page, limit, status);
  }

  @Get('statistics')
  @Roles('admin', 'moderator')
  @ApiOperation({ summary: 'Get report statistics (Admin/Moderator only)' })
  @ApiResponse({ status: 200, description: 'Returns report statistics' })
  getStatistics() {
    return this.reportsService.getStatistics();
  }

  @Get('my-reports')
  @ApiOperation({ summary: 'Get current user reports' })
  @ApiResponse({ status: 200, description: 'Returns user reports' })
  getMyReports(@CurrentUser() user: User) {
    return this.reportsService.findByReporter(user.id);
  }

  @Get(':id')
  @Roles('admin', 'moderator')
  @ApiOperation({ summary: 'Get report by ID (Admin/Moderator only)' })
  @ApiResponse({ status: 200, description: 'Returns report' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.reportsService.findOne(id);
  }

  @Patch(':id')
  @Roles('admin', 'moderator')
  @ApiOperation({ summary: 'Update report (Admin/Moderator only)' })
  @ApiResponse({ status: 200, description: 'Report updated successfully' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateReportDto: UpdateReportDto,
  ) {
    return this.reportsService.update(id, updateReportDto);
  }

  @Post(':id/review')
  @Roles('admin', 'moderator')
  @ApiOperation({ summary: 'Review report (Admin/Moderator only)' })
  @ApiResponse({ status: 200, description: 'Report reviewed successfully' })
  review(
    @Param('id', ParseIntPipe) id: number,
    @Body() reviewReportDto: ReviewReportDto,
    @CurrentUser() user: User,
  ) {
    return this.reportsService.review(id, reviewReportDto, user.id);
  }

  @Delete(':id')
  @Roles('admin')
  @ApiOperation({ summary: 'Delete report (Admin only)' })
  @ApiResponse({ status: 200, description: 'Report deleted successfully' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.reportsService.remove(id);
  }
}
