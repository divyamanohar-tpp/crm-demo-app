import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateScheduleEventDto } from './dto/create-schedule-event.dto';

@Injectable()
export class ScheduleService {
  constructor(private prisma: PrismaService) {}

  async findAll(companyId: string, start?: string, end?: string) {
    const where: Record<string, unknown> = {};
    if (start && end) {
      where.startTime = { gte: new Date(start), lte: new Date(end) };
    }

    const events = await this.prisma.scheduleEvent.findMany({
      where,
      include: {
        job: {
          select: {
            id: true,
            jobNumber: true,
            title: true,
            companyId: true,
            customer: { select: { firstName: true, lastName: true } },
          },
        },
      },
      orderBy: { startTime: 'asc' },
    });

    return events.filter((e) => !e.job || e.job.companyId === companyId);
  }

  async create(dto: CreateScheduleEventDto) {
    return this.prisma.scheduleEvent.create({
      data: {
        jobId: dto.jobId,
        title: dto.title,
        description: dto.description,
        startTime: new Date(dto.startTime),
        endTime: new Date(dto.endTime),
        allDay: dto.allDay || false,
        color: dto.color,
      },
      include: { job: true },
    });
  }

  async remove(id: string) {
    return this.prisma.scheduleEvent.delete({ where: { id } });
  }
}
