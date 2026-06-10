import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';
import { InvoiceStatus } from '@contractflow/database';

@Injectable()
export class InvoicesService {
  constructor(private prisma: PrismaService) {}

  async findAll(companyId: string, status?: InvoiceStatus) {
    const where: Record<string, unknown> = { companyId };
    if (status) where.status = status;

    return this.prisma.invoice.findMany({
      where,
      include: {
        customer: { select: { id: true, firstName: true, lastName: true, companyName: true } },
        job: { select: { id: true, jobNumber: true, title: true } },
        payments: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string, companyId: string) {
    const invoice = await this.prisma.invoice.findFirst({
      where: { id, companyId },
      include: {
        customer: true,
        job: true,
        lineItems: { orderBy: { sortOrder: 'asc' } },
        payments: { orderBy: { createdAt: 'desc' } },
      },
    });
    if (!invoice) throw new NotFoundException('Invoice not found');
    return invoice;
  }

  async create(companyId: string, dto: CreateInvoiceDto) {
    const count = await this.prisma.invoice.count({ where: { companyId } });
    const invoiceNumber = dto.invoiceNumber || `INV-${new Date().getFullYear()}-${String(count + 1).padStart(3, '0')}`;
    const subtotal = dto.lineItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
    const taxAmount = subtotal * (dto.taxRate || 0);
    const totalAmount = subtotal + taxAmount - (dto.discount || 0);

    return this.prisma.invoice.create({
      data: {
        companyId,
        customerId: dto.customerId,
        jobId: dto.jobId,
        invoiceNumber,
        taxRate: dto.taxRate || 0,
        discount: dto.discount || 0,
        subtotal,
        taxAmount,
        totalAmount,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
        notes: dto.notes,
        lineItems: {
          create: dto.lineItems.map((item, index) => ({
            description: item.description,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            total: item.quantity * item.unitPrice,
            sortOrder: index,
          })),
        },
      },
      include: { lineItems: true, customer: true },
    });
  }

  async update(id: string, companyId: string, dto: UpdateInvoiceDto) {
    await this.findOne(id, companyId);
    return this.prisma.invoice.update({
      where: { id },
      data: dto,
      include: { lineItems: true },
    });
  }

  async remove(id: string, companyId: string) {
    await this.findOne(id, companyId);
    return this.prisma.invoice.delete({ where: { id } });
  }
}
