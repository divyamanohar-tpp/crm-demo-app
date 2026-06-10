import { IsString, IsOptional, IsNumber, IsArray, ValidateNested, IsDateString } from 'class-validator';
import { Type } from 'class-transformer';

class LineItemDto {
  @IsString() description: string;
  @IsOptional() @IsString() productId?: string;
  @IsNumber() quantity: number;
  @IsNumber() unitPrice: number;
  @IsOptional() @IsNumber() markup?: number;
}

export class CreateEstimateDto {
  @IsOptional() @IsString() opportunityId?: string;
  @IsString() title: string;
  @IsOptional() @IsNumber() taxRate?: number;
  @IsOptional() @IsNumber() discount?: number;
  @IsOptional() @IsString() notes?: string;
  @IsOptional() @IsDateString() validUntil?: string;
  @IsArray() @ValidateNested({ each: true }) @Type(() => LineItemDto)
  lineItems: LineItemDto[];
}
