import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Profile } from './entities/profile.entity';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UserStatus } from '../common/enums/user-status.enum';

@Injectable()
export class ProfilesService {
  constructor(
    @InjectRepository(Profile)
    private readonly profileRepository: Repository<Profile>,
  ) {}

  async create(createProfileDto: CreateProfileDto): Promise<Profile> {
    // Check if nickname is already taken
    const existingProfile = await this.profileRepository.findOne({
      where: { nickname: createProfileDto.nickname },
    });

    if (existingProfile) {
      throw new BadRequestException('Nickname already taken');
    }

    const profile = this.profileRepository.create(createProfileDto);
    return this.profileRepository.save(profile);
  }

  async findAll(): Promise<Profile[]> {
    return this.profileRepository.find({ relations: ['user'] });
  }

  async findOne(id: number): Promise<Profile> {
    const profile = await this.profileRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!profile) {
      throw new NotFoundException('Profile not found');
    }

    return profile;
  }

  async findByUserId(userId: number): Promise<Profile> {
    const profile = await this.profileRepository.findOne({
      where: { userId },
      relations: ['user'],
    });

    if (!profile) {
      throw new NotFoundException('Profile not found');
    }

    return profile;
  }

  async findByNickname(nickname: string): Promise<Profile | null> {
    return this.profileRepository.findOne({ where: { nickname } });
  }

  async update(id: number, updateProfileDto: UpdateProfileDto): Promise<Profile> {
    const profile = await this.findOne(id);

    // Check if nickname is being changed and if it's already taken
    if (updateProfileDto.nickname && updateProfileDto.nickname !== profile.nickname) {
      const existingProfile = await this.findByNickname(updateProfileDto.nickname);
      if (existingProfile) {
        throw new BadRequestException('Nickname already taken');
      }
    }

    Object.assign(profile, updateProfileDto);
    return this.profileRepository.save(profile);
  }

  async updateStatus(userId: number, status: UserStatus): Promise<Profile> {
    const profile = await this.findByUserId(userId);
    profile.status = status;
    return this.profileRepository.save(profile);
  }

  async updateAvatar(userId: number, avatarPath: string): Promise<Profile> {
    const profile = await this.findByUserId(userId);
    profile.avatar = avatarPath;
    return this.profileRepository.save(profile);
  }

  async remove(id: number): Promise<void> {
    const profile = await this.findOne(id);
    await this.profileRepository.remove(profile);
  }

  async searchProfiles(query: string): Promise<Profile[]> {
    return this.profileRepository
      .createQueryBuilder('profile')
      .where('profile.nickname ILIKE :query', { query: `%${query}%` })
      .orWhere('profile.bio ILIKE :query', { query: `%${query}%` })
      .limit(20)
      .getMany();
  }
}
