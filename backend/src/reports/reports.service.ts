import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Report } from './entities/report.entity';
import { CreateReportDto } from './dto/create-report.dto';
import { UpdateReportDto } from './dto/update-report.dto';
import { ReviewReportDto } from './dto/review-report.dto';
import { ReportStatus } from '../common/enums/report-type.enum';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(Report)
    private readonly reportRepository: Repository<Report>,
  ) {}

  async create(createReportDto: CreateReportDto, reporterId: number): Promise<Report> {
    const report = this.reportRepository.create({
      ...createReportDto,
      reporterId,
    });
    return this.reportRepository.save(report);
  }

  async findAll(page = 1, limit = 20, status?: ReportStatus): Promise<Report[]> {
    const skip = (page - 1) * limit;
    const where: any = {};

    if (status) {
      where.status = status;
    }

    return this.reportRepository.find({
      where,
      skip,
      take: limit,
      order: { createdAt: 'DESC' },
      relations: ['reporter', 'reportedUser'],
    });
  }

  async findOne(id: number): Promise<Report> {
    const report = await this.reportRepository.findOne({
      where: { id },
      relations: ['reporter', 'reportedUser'],
    });

    if (!report) {
      throw new NotFoundException('Report not found');
    }

    return report;
  }

  async findByReporter(reporterId: number): Promise<Report[]> {
    return this.reportRepository.find({
      where: { reporterId },
      order: { createdAt: 'DESC' },
    });
  }

  async findByReportedUser(reportedUserId: number): Promise<Report[]> {
    return this.reportRepository.find({
      where: { reportedUserId },
      order: { createdAt: 'DESC' },
    });
  }

  async update(id: number, updateReportDto: UpdateReportDto): Promise<Report> {
    const report = await this.findOne(id);
    Object.assign(report, updateReportDto);
    return this.reportRepository.save(report);
  }

  async review(id: number, reviewReportDto: ReviewReportDto, reviewerId: number): Promise<Report> {
    const report = await this.findOne(id);

    report.status = reviewReportDto.status;
    report.reviewNotes = reviewReportDto.reviewNotes || '';
    report.reviewedBy = reviewerId;
    report.reviewedAt = new Date();

    return this.reportRepository.save(report);
  }

  async remove(id: number): Promise<void> {
    const report = await this.findOne(id);
    await this.reportRepository.remove(report);
  }

  async getStatistics(): Promise<any> {
    const total = await this.reportRepository.count();
    const pending = await this.reportRepository.count({
      where: { status: ReportStatus.PENDING },
    });
    const reviewing = await this.reportRepository.count({
      where: { status: ReportStatus.REVIEWING },
    });
    const resolved = await this.reportRepository.count({
      where: { status: ReportStatus.RESOLVED },
    });
    const rejected = await this.reportRepository.count({
      where: { status: ReportStatus.REJECTED },
    });

    return {
      total,
      pending,
      reviewing,
      resolved,
      rejected,
    };
  }
}
