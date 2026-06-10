import { IsString, IsOptional, IsEnum, IsEmail, IsInt, Min, Max } from 'class-validator';
import { LeadStatus, LeadSource } from '@contractflow/database';

export class UpdateLeadDto {
  @IsOptional() @IsString() firstName?: string;
  @IsOptional() @IsString() lastName?: string;
  @IsOptional() @IsString() companyName?: string;
  @IsOptional() @IsEmail() email?: string;
  @IsOptional() @IsString() phone?: string;
  @IsOptional() @IsString() address?: string;
  @IsOptional() @IsString() city?: string;
  @IsOptional() @IsString() state?: string;
  @IsOptional() @IsString() zip?: string;
  @IsOptional() @IsEnum(LeadSource) source?: LeadSource;
  @IsOptional() @IsEnum(LeadStatus) status?: LeadStatus;
  @IsOptional() @IsString() notes?: string;
  @IsOptional() @IsString() ownerId?: string;
  @IsOptional() @IsInt() @Min(0) @Max(100) score?: number;
}
