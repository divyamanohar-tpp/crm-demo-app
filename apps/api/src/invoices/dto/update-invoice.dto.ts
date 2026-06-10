import { IsString, IsOptional, IsEnum } from 'class-validator';
import { InvoiceStatus } from '@contractflow/database';

export class UpdateInvoiceDto {
  @IsOptional() @IsEnum(InvoiceStatus) status?: InvoiceStatus;
  @IsOptional() @IsString() notes?: string;
}
