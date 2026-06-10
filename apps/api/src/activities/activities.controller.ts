import { Controller, Get, Post, Body, Query, UseGuards } from '@nestjs/common';
import { ActivitiesService } from './activities.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { CreateActivityDto } from './dto/create-activity.dto';

@Controller('activities')
@UseGuards(JwtAuthGuard)
export class ActivitiesController {
  constructor(private activitiesService: ActivitiesService) {}

  @Get()
  findByEntity(
    @Query('entityType') entityType: string,
    @Query('entityId') entityId: string,
  ) {
    return this.activitiesService.findByEntity(entityType, entityId);
  }

  @Post()
  create(@CurrentUser('id') userId: string, @Body() dto: CreateActivityDto) {
    return this.activitiesService.create(userId, dto);
  }
}
