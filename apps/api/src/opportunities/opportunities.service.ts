import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOpportunityDto } from './dto/create-opportunity.dto';
import { UpdateOpportunityDto } from './dto/update-opportunity.dto';
import { OpportunityStage } from '@contractflow/database';

@Injectable()
export class OpportunitiesService {
  constructor(private prisma: PrismaService) {}

  async findAll(companyId: string, stage?: OpportunityStage) {
    const where: Record<string, unknown> = { companyId };
    if (stage) where.stage = stage;

    return this.prisma.opportunity.findMany({
      where,
      include: {
        customer: { select: { id: true, firstName: true, lastName: true, companyName: true } },
        estimates: { select: { id: true, totalAmount: true, status: true } },
      },
      orderBy: { updatedAt: 'desc' },
    });
  }

  async findPipeline(companyId: string) {
    const opportunities = await this.findAll(companyId);
    const stages = Object.values(OpportunityStage);
    return stages.map((stage) => ({
      stage,
      opportunities: opportunities.filter((o) => o.stage === stage),
      totalValue: opportunities
        .filter((o) => o.stage === stage)
        .reduce((sum, o) => sum + Number(o.value), 0),
    }));
  }

  async findOne(id: string, companyId: string) {
    const opp = await this.prisma.opportunity.findFirst({
      where: { id, companyId },
      include: {
        customer: true,
        lead: true,
        estimates: { include: { lineItems: true } },
        contracts: true,
        activities: {
          include: { user: { select: { id: true, name: true } } },
          orderBy: { createdAt: 'desc' },
        },
      },
    });
    if (!opp) throw new NotFoundException('Opportunity not found');
    return opp;
  }

  async create(companyId: string, dto: CreateOpportunityDto) {
    return this.prisma.opportunity.create({
      data: { ...dto, companyId },
      include: { customer: true },
    });
  }

  async update(id: string, companyId: string, dto: UpdateOpportunityDto) {
    await this.findOne(id, companyId);
    return this.prisma.opportunity.update({
      where: { id },
      data: dto,
      include: { customer: true },
    });
  }

  async updateStage(id: string, companyId: string, stage: OpportunityStage) {
    return this.update(id, companyId, { stage });
  }

  async remove(id: string, companyId: string) {
    await this.findOne(id, companyId);
    return this.prisma.opportunity.delete({ where: { id } });
  }
}
