import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateActivityDto } from './dto/create-activity.dto';

@Injectable()
export class ActivitiesService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateActivityDto) {
    return this.prisma.activity.create({
      data: {
        entityType: dto.entityType,
        entityId: dto.entityId,
        type: dto.type,
        title: dto.title,
        content: dto.content,
        userId,
        leadId: dto.leadId,
        customerId: dto.customerId,
        opportunityId: dto.opportunityId,
        jobId: dto.jobId,
      },
      include: { user: { select: { id: true, name: true } } },
    });
  }

  async findByEntity(entityType: string, entityId: string) {
    return this.prisma.activity.findMany({
      where: { entityType, entityId },
      include: { user: { select: { id: true, name: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }
}
