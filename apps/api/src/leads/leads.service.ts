import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLeadDto } from './dto/create-lead.dto';
import { UpdateLeadDto } from './dto/update-lead.dto';
import { LeadStatus } from '@contractflow/database';

@Injectable()
export class LeadsService {
  constructor(private prisma: PrismaService) {}

  async findAll(companyId: string, params?: { status?: LeadStatus; search?: string; ownerId?: string }) {
    const where: Record<string, unknown> = { companyId };

    if (params?.status && Object.values(LeadStatus).includes(params.status)) {
      where.status = params.status;
    }
    if (params?.ownerId) where.ownerId = params.ownerId;
    if (params?.search?.trim()) {
      where.OR = [
        { firstName: { contains: params.search.trim(), mode: 'insensitive' } },
        { lastName: { contains: params.search.trim(), mode: 'insensitive' } },
        { email: { contains: params.search.trim(), mode: 'insensitive' } },
        { phone: { contains: params.search.trim(), mode: 'insensitive' } },
        { companyName: { contains: params.search.trim(), mode: 'insensitive' } },
      ];
    }

    return this.prisma.lead.findMany({
      where,
      include: {
        owner: { select: { id: true, name: true, email: true } },
        _count: { select: { activities: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string, companyId: string) {
    const lead = await this.prisma.lead.findFirst({
      where: { id, companyId },
      include: {
        owner: { select: { id: true, name: true, email: true } },
        activities: {
          include: { user: { select: { id: true, name: true } } },
          orderBy: { createdAt: 'desc' },
        },
      },
    });
    if (!lead) throw new NotFoundException('Lead not found');
    return lead;
  }

  async create(companyId: string, dto: CreateLeadDto) {
    return this.prisma.lead.create({
      data: { ...dto, companyId },
      include: { owner: { select: { id: true, name: true, email: true } } },
    });
  }

  async update(id: string, companyId: string, dto: UpdateLeadDto) {
    await this.findOne(id, companyId);
    return this.prisma.lead.update({
      where: { id },
      data: dto,
      include: { owner: { select: { id: true, name: true, email: true } } },
    });
  }

  async bulkUpdate(companyId: string, ids: string[], data: UpdateLeadDto) {
    return this.prisma.lead.updateMany({
      where: { id: { in: ids }, companyId },
      data,
    });
  }

  async remove(id: string, companyId: string) {
    await this.findOne(id, companyId);
    return this.prisma.lead.delete({ where: { id } });
  }

  async getStats(companyId: string) {
    const [total, byStatus] = await Promise.all([
      this.prisma.lead.count({ where: { companyId } }),
      this.prisma.lead.groupBy({
        by: ['status'],
        where: { companyId },
        _count: true,
      }),
    ]);
    return { total, byStatus };
  }
}
