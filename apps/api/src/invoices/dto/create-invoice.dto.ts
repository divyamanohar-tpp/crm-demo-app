import { IsString, IsOptional, IsNumber, IsArray, ValidateNested, IsDateString } from 'class-validator';
import { Type } from 'class-transformer';

class InvoiceLineItemDto {
  @IsString() description: string;
  @IsNumber() quantity: number;
  @IsNumber() unitPrice: number;
}

export class CreateInvoiceDto {
  @IsString() customerId: string;
  @IsOptional() @IsString() jobId?: string;
  @IsOptional() @IsString() invoiceNumber?: string;
  @IsOptional() @IsNumber() taxRate?: number;
  @IsOptional() @IsNumber() discount?: number;
  @IsOptional() @IsDateString() dueDate?: string;
  @IsOptional() @IsString() notes?: string;
  @IsArray() @ValidateNested({ each: true }) @Type(() => InvoiceLineItemDto)
  lineItems: InvoiceLineItemDto[];
}
