import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEstimateDto } from './dto/create-estimate.dto';
import { UpdateEstimateDto } from './dto/update-estimate.dto';

@Injectable()
export class EstimatesService {
  constructor(private prisma: PrismaService) {}

  async findAll(companyId: string) {
    return this.prisma.estimate.findMany({
      where: { companyId },
      include: {
        opportunity: {
          include: { customer: { select: { id: true, firstName: true, lastName: true } } },
        },
        lineItems: { orderBy: { sortOrder: 'asc' } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string, companyId: string) {
    const estimate = await this.prisma.estimate.findFirst({
      where: { id, companyId },
      include: {
        opportunity: { include: { customer: true } },
        lineItems: { orderBy: { sortOrder: 'asc' }, include: { product: true } },
        contracts: true,
      },
    });
    if (!estimate) throw new NotFoundException('Estimate not found');
    return estimate;
  }

  async create(companyId: string, dto: CreateEstimateDto) {
    const subtotal = dto.lineItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
    const taxAmount = subtotal * (dto.taxRate || 0);
    const totalAmount = subtotal + taxAmount - (dto.discount || 0);

    return this.prisma.estimate.create({
      data: {
        companyId,
        opportunityId: dto.opportunityId,
        title: dto.title,
        taxRate: dto.taxRate || 0,
        discount: dto.discount || 0,
        subtotal,
        taxAmount,
        totalAmount,
        notes: dto.notes,
        validUntil: dto.validUntil ? new Date(dto.validUntil) : undefined,
        lineItems: {
          create: dto.lineItems.map((item, index) => ({
            description: item.description,
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            markup: item.markup || 0,
            total: item.quantity * item.unitPrice * (1 + (item.markup || 0)),
            sortOrder: index,
          })),
        },
      },
      include: { lineItems: true },
    });
  }

  async update(id: string, companyId: string, dto: UpdateEstimateDto) {
    await this.findOne(id, companyId);
    return this.prisma.estimate.update({
      where: { id },
      data: dto,
      include: { lineItems: true },
    });
  }

  async remove(id: string, companyId: string) {
    await this.findOne(id, companyId);
    return this.prisma.estimate.delete({ where: { id } });
  }
}
