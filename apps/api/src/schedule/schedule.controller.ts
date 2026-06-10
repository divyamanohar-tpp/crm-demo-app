import { Controller, Get, Post, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ScheduleService } from './schedule.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { CreateScheduleEventDto } from './dto/create-schedule-event.dto';

@Controller('schedule')
@UseGuards(JwtAuthGuard)
export class ScheduleController {
  constructor(private scheduleService: ScheduleService) {}

  @Get()
  findAll(
    @CurrentUser('companyId') companyId: string,
    @Query('start') start?: string,
    @Query('end') end?: string,
  ) {
    return this.scheduleService.findAll(companyId, start, end);
  }

  @Post()
  create(@Body() dto: CreateScheduleEventDto) {
    return this.scheduleService.create(dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.scheduleService.remove(id);
  }
}
