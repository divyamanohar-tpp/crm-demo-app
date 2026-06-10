import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateJobDto } from './dto/create-job.dto';
import { UpdateJobDto } from './dto/update-job.dto';
import { JobStatus } from '@contractflow/database';

@Injectable()
export class JobsService {
  constructor(private prisma: PrismaService) {}

  async findAll(companyId: string, status?: JobStatus) {
    const where: Record<string, unknown> = { companyId };
    if (status) where.status = status;

    return this.prisma.job.findMany({
      where,
      include: {
        customer: { select: { id: true, firstName: true, lastName: true, companyName: true } },
        projectManager: { select: { id: true, name: true } },
        crewAssignments: { include: { user: { select: { id: true, name: true } } } },
        _count: { select: { workOrders: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string, companyId: string) {
    const job = await this.prisma.job.findFirst({
      where: { id, companyId },
      include: {
        customer: true,
        projectManager: { select: { id: true, name: true, email: true } },
        crewAssignments: { include: { user: { select: { id: true, name: true, role: true } } } },
        workOrders: {
          include: {
            checkIns: { include: { user: { select: { id: true, name: true } } } },
            photos: true,
          },
        },
        activities: {
          include: { user: { select: { id: true, name: true } } },
          orderBy: { createdAt: 'desc' },
        },
        photos: true,
        invoices: true,
      },
    });
    if (!job) throw new NotFoundException('Job not found');
    return job;
  }

  async create(companyId: string, dto: CreateJobDto) {
    const count = await this.prisma.job.count({ where: { companyId } });
    const jobNumber = dto.jobNumber || `JOB-${new Date().getFullYear()}-${String(count + 1).padStart(3, '0')}`;

    return this.prisma.job.create({
      data: {
        companyId,
        customerId: dto.customerId,
        projectManagerId: dto.projectManagerId,
        jobNumber,
        title: dto.title,
        address: dto.address,
        scope: dto.scope,
        status: dto.status,
        scheduledStart: dto.scheduledStart ? new Date(dto.scheduledStart) : undefined,
        scheduledEnd: dto.scheduledEnd ? new Date(dto.scheduledEnd) : undefined,
        crewAssignments: dto.crewIds?.length
          ? { create: dto.crewIds.map((userId) => ({ userId })) }
          : undefined,
      },
      include: {
        customer: true,
        projectManager: { select: { id: true, name: true } },
      },
    });
  }

  async update(id: string, companyId: string, dto: UpdateJobDto) {
    await this.findOne(id, companyId);
    const data: Record<string, unknown> = { ...dto };
    if (dto.scheduledStart) data.scheduledStart = new Date(dto.scheduledStart);
    if (dto.scheduledEnd) data.scheduledEnd = new Date(dto.scheduledEnd);
    return this.prisma.job.update({
      where: { id },
      data,
      include: { customer: true, projectManager: { select: { id: true, name: true } } },
    });
  }

  async remove(id: string, companyId: string) {
    await this.findOne(id, companyId);
    return this.prisma.job.delete({ where: { id } });
  }
}
