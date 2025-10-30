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
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { EmoticonsService } from './emoticons.service';
import { CreateEmoticonDto } from './dto/create-emoticon.dto';
import { UpdateEmoticonDto } from './dto/update-emoticon.dto';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { CurrentUser } from '../decorators/current-user.decorator';
import { User } from '../users/entities/user.entity';
import { Public } from '../decorators/public.decorator';

@ApiTags('Emoticons')
@Controller('emoticons')
export class EmoticonsController {
  constructor(private readonly emoticonsService: EmoticonsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Create a new emoticon' })
  @ApiResponse({ status: 201, description: 'Emoticon created successfully' })
  create(@Body() createEmoticonDto: CreateEmoticonDto, @CurrentUser() user: User) {
    return this.emoticonsService.create(createEmoticonDto, user.id);
  }

  @Post('upload')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @UseInterceptors(FileInterceptor('emoticon'))
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Upload emoticon image' })
  @ApiResponse({ status: 200, description: 'Emoticon uploaded successfully' })
  uploadEmoticon(@UploadedFile() file: Express.Multer.File, @CurrentUser() user: User) {
    const createDto: CreateEmoticonDto = {
      name: file.originalname,
      imageUrl: file.path,
      fileSize: file.size,
      mimeType: file.mimetype,
    };
    return this.emoticonsService.create(createDto, user.id);
  }

  @Public()
  @Get()
  @ApiOperation({ summary: 'Get all emoticons' })
  @ApiResponse({ status: 200, description: 'Returns all emoticons' })
  findAll(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('category') category?: string,
  ) {
    return this.emoticonsService.findAll(page, limit, category);
  }

  @Public()
  @Get('popular')
  @ApiOperation({ summary: 'Get popular emoticons' })
  @ApiResponse({ status: 200, description: 'Returns popular emoticons' })
  getPopular(@Query('limit') limit?: number) {
    return this.emoticonsService.getPopular(limit);
  }

  @Public()
  @Get('recent')
  @ApiOperation({ summary: 'Get recent emoticons' })
  @ApiResponse({ status: 200, description: 'Returns recent emoticons' })
  getRecent(@Query('limit') limit?: number) {
    return this.emoticonsService.getRecent(limit);
  }

  @Public()
  @Get('categories')
  @ApiOperation({ summary: 'Get all emoticon categories' })
  @ApiResponse({ status: 200, description: 'Returns all categories' })
  getCategories() {
    return this.emoticonsService.getCategories();
  }

  @Public()
  @Get('search')
  @ApiOperation({ summary: 'Search emoticons' })
  @ApiResponse({ status: 200, description: 'Returns matching emoticons' })
  search(
    @Query('q') query: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.emoticonsService.search(query, page, limit);
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @Get('my-emoticons')
  @ApiOperation({ summary: 'Get current user emoticons' })
  @ApiResponse({ status: 200, description: 'Returns user emoticons' })
  getMyEmoticons(@CurrentUser() user: User) {
    return this.emoticonsService.findByUploader(user.id);
  }

  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Get emoticon by ID' })
  @ApiResponse({ status: 200, description: 'Returns emoticon' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.emoticonsService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @Patch(':id')
  @ApiOperation({ summary: 'Update emoticon' })
  @ApiResponse({ status: 200, description: 'Emoticon updated successfully' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateEmoticonDto: UpdateEmoticonDto,
  ) {
    return this.emoticonsService.update(id, updateEmoticonDto);
  }

  @Post(':id/download')
  @ApiOperation({ summary: 'Increment download count' })
  @ApiResponse({ status: 200, description: 'Download count incremented' })
  incrementDownload(@Param('id', ParseIntPipe) id: number) {
    return this.emoticonsService.incrementDownloadCount(id);
  }

  @Post(':id/use')
  @ApiOperation({ summary: 'Increment usage count' })
  @ApiResponse({ status: 200, description: 'Usage count incremented' })
  incrementUsage(@Param('id', ParseIntPipe) id: number) {
    return this.emoticonsService.incrementUsageCount(id);
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @Delete(':id')
  @ApiOperation({ summary: 'Delete emoticon' })
  @ApiResponse({ status: 200, description: 'Emoticon deleted successfully' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.emoticonsService.remove(id);
  }
}
