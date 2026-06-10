import { IsString, IsOptional, IsNumber, IsBoolean } from 'class-validator';

export class CreateProductDto {
  @IsString() name: string;
  @IsOptional() @IsString() description?: string;
  @IsNumber() unitPrice: number;
  @IsOptional() @IsString() unit?: string;
  @IsOptional() @IsString() category?: string;
  @IsOptional() @IsBoolean() isLabor?: boolean;
}
