import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { LeadsService } from './leads.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { CreateLeadDto } from './dto/create-lead.dto';
import { UpdateLeadDto } from './dto/update-lead.dto';
import { LeadStatus } from '@contractflow/database';

@Controller('leads')
@UseGuards(JwtAuthGuard)
export class LeadsController {
  constructor(private leadsService: LeadsService) {}

  @Get()
  findAll(
    @CurrentUser('companyId') companyId: string,
    @Query('status') status?: LeadStatus,
    @Query('search') search?: string,
    @Query('ownerId') ownerId?: string,
  ) {
    return this.leadsService.findAll(companyId, { status, search, ownerId });
  }

  @Get('stats')
  getStats(@CurrentUser('companyId') companyId: string) {
    return this.leadsService.getStats(companyId);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @CurrentUser('companyId') companyId: string) {
    return this.leadsService.findOne(id, companyId);
  }

  @Post()
  create(@CurrentUser('companyId') companyId: string, @Body() dto: CreateLeadDto) {
    return this.leadsService.create(companyId, dto);
  }

  @Patch('bulk')
  bulkUpdate(
    @CurrentUser('companyId') companyId: string,
    @Body() body: { ids: string[]; data: UpdateLeadDto },
  ) {
    return this.leadsService.bulkUpdate(companyId, body.ids, body.data);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @CurrentUser('companyId') companyId: string,
    @Body() dto: UpdateLeadDto,
  ) {
    return this.leadsService.update(id, companyId, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @CurrentUser('companyId') companyId: string) {
    return this.leadsService.remove(id, companyId);
  }
}
