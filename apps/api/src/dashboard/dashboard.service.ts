import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getStats(companyId: string) {
    const [
      leadCount,
      customerCount,
      activeJobs,
      openOpportunities,
      pipelineValue,
      unpaidInvoices,
      recentLeads,
      recentActivities,
    ] = await Promise.all([
      this.prisma.lead.count({ where: { companyId, status: { not: 'LOST' } } }),
      this.prisma.customer.count({ where: { companyId } }),
      this.prisma.job.count({ where: { companyId, status: { in: ['SCHEDULED', 'IN_PROGRESS'] } } }),
      this.prisma.opportunity.count({ where: { companyId, stage: { notIn: ['WON', 'LOST'] } } }),
      this.prisma.opportunity.aggregate({
        where: { companyId, stage: { notIn: ['WON', 'LOST'] } },
        _sum: { value: true },
      }),
      this.prisma.invoice.aggregate({
        where: { companyId, status: { in: ['SENT', 'OVERDUE', 'PARTIALLY_PAID'] } },
        _sum: { totalAmount: true },
        _count: true,
      }),
      this.prisma.lead.findMany({
        where: { companyId },
        orderBy: { createdAt: 'desc' },
        take: 5,
        include: { owner: { select: { name: true } } },
      }),
      this.prisma.activity.findMany({
        where: {
          OR: [
            { lead: { companyId } },
            { customer: { companyId } },
            { job: { companyId } },
            { opportunity: { companyId } },
          ],
        },
        orderBy: { createdAt: 'desc' },
        take: 10,
        include: { user: { select: { name: true } } },
      }),
    ]);

    const wonOpportunities = await this.prisma.opportunity.count({
      where: { companyId, stage: 'WON' },
    });
    const totalOpportunities = await this.prisma.opportunity.count({ where: { companyId } });
    const winRate = totalOpportunities > 0 ? Math.round((wonOpportunities / totalOpportunities) * 100) : 0;

    return {
      leads: leadCount,
      customers: customerCount,
      activeJobs,
      openOpportunities,
      pipelineValue: Number(pipelineValue._sum.value || 0),
      unpaidInvoices: {
        count: unpaidInvoices._count,
        total: Number(unpaidInvoices._sum.totalAmount || 0),
      },
      winRate,
      recentLeads,
      recentActivities,
    };
  }
}
