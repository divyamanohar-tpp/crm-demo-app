import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { OpportunitiesService } from './opportunities.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { CreateOpportunityDto } from './dto/create-opportunity.dto';
import { UpdateOpportunityDto } from './dto/update-opportunity.dto';
import { OpportunityStage } from '@contractflow/database';

@Controller('opportunities')
@UseGuards(JwtAuthGuard)
export class OpportunitiesController {
  constructor(private opportunitiesService: OpportunitiesService) {}

  @Get()
  findAll(
    @CurrentUser('companyId') companyId: string,
    @Query('stage') stage?: OpportunityStage,
  ) {
    return this.opportunitiesService.findAll(companyId, stage);
  }

  @Get('pipeline')
  findPipeline(@CurrentUser('companyId') companyId: string) {
    return this.opportunitiesService.findPipeline(companyId);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @CurrentUser('companyId') companyId: string) {
    return this.opportunitiesService.findOne(id, companyId);
  }

  @Post()
  create(@CurrentUser('companyId') companyId: string, @Body() dto: CreateOpportunityDto) {
    return this.opportunitiesService.create(companyId, dto);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @CurrentUser('companyId') companyId: string,
    @Body() dto: UpdateOpportunityDto,
  ) {
    return this.opportunitiesService.update(id, companyId, dto);
  }

  @Patch(':id/stage')
  updateStage(
    @Param('id') id: string,
    @CurrentUser('companyId') companyId: string,
    @Body('stage') stage: OpportunityStage,
  ) {
    return this.opportunitiesService.updateStage(id, companyId, stage);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @CurrentUser('companyId') companyId: string) {
    return this.opportunitiesService.remove(id, companyId);
  }
}
