import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Emoticon } from './entities/emoticon.entity';
import { CreateEmoticonDto } from './dto/create-emoticon.dto';
import { UpdateEmoticonDto } from './dto/update-emoticon.dto';

@Injectable()
export class EmoticonsService {
  constructor(
    @InjectRepository(Emoticon)
    private readonly emoticonRepository: Repository<Emoticon>,
  ) {}

  async create(createEmoticonDto: CreateEmoticonDto, uploaderId: number): Promise<Emoticon> {
    const emoticon = this.emoticonRepository.create({
      ...createEmoticonDto,
      uploaderId,
    });
    return this.emoticonRepository.save(emoticon);
  }

  async findAll(page = 1, limit = 20, category?: string): Promise<Emoticon[]> {
    const skip = (page - 1) * limit;
    const where: any = { isActive: true, isPublic: true };

    if (category) {
      where.category = category;
    }

    return this.emoticonRepository.find({
      where,
      skip,
      take: limit,
      order: { downloadCount: 'DESC' },
      relations: ['uploader'],
    });
  }

  async findOne(id: number): Promise<Emoticon> {
    const emoticon = await this.emoticonRepository.findOne({
      where: { id },
      relations: ['uploader'],
    });

    if (!emoticon) {
      throw new NotFoundException('Emoticon not found');
    }

    return emoticon;
  }

  async findByUploader(uploaderId: number): Promise<Emoticon[]> {
    return this.emoticonRepository.find({
      where: { uploaderId },
      order: { createdAt: 'DESC' },
    });
  }

  async update(id: number, updateEmoticonDto: UpdateEmoticonDto): Promise<Emoticon> {
    const emoticon = await this.findOne(id);
    Object.assign(emoticon, updateEmoticonDto);
    return this.emoticonRepository.save(emoticon);
  }

  async incrementDownloadCount(id: number): Promise<void> {
    await this.emoticonRepository.increment({ id }, 'downloadCount', 1);
  }

  async incrementUsageCount(id: number): Promise<void> {
    await this.emoticonRepository.increment({ id }, 'usageCount', 1);
  }

  async remove(id: number): Promise<void> {
    const emoticon = await this.findOne(id);
    await this.emoticonRepository.remove(emoticon);
  }

  async search(query: string, page = 1, limit = 20): Promise<Emoticon[]> {
    const skip = (page - 1) * limit;

    return this.emoticonRepository.find({
      where: [
        { name: Like(`%${query}%`), isActive: true, isPublic: true },
        { description: Like(`%${query}%`), isActive: true, isPublic: true },
        { tags: Like(`%${query}%`), isActive: true, isPublic: true },
      ],
      skip,
      take: limit,
      order: { usageCount: 'DESC' },
    });
  }

  async getPopular(limit = 10): Promise<Emoticon[]> {
    return this.emoticonRepository.find({
      where: { isActive: true, isPublic: true },
      order: { usageCount: 'DESC' },
      take: limit,
    });
  }

  async getRecent(limit = 10): Promise<Emoticon[]> {
    return this.emoticonRepository.find({
      where: { isActive: true, isPublic: true },
      order: { createdAt: 'DESC' },
      take: limit,
    });
  }

  async getCategories(): Promise<string[]> {
    const result = await this.emoticonRepository
      .createQueryBuilder('emoticon')
      .select('DISTINCT emoticon.category', 'category')
      .where('emoticon.isActive = :isActive', { isActive: true })
      .andWhere('emoticon.isPublic = :isPublic', { isPublic: true })
      .andWhere('emoticon.category IS NOT NULL')
      .getRawMany();

    return result.map((r) => r.category);
  }
}
