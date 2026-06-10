import { IsString, IsOptional, IsEnum, IsNumber, IsDateString } from 'class-validator';
import { OpportunityStage } from '@contractflow/database';

export class CreateOpportunityDto {
  @IsString() customerId: string;
  @IsOptional() @IsString() leadId?: string;
  @IsString() title: string;
  @IsOptional() @IsEnum(OpportunityStage) stage?: OpportunityStage;
  @IsOptional() @IsNumber() value?: number;
  @IsOptional() @IsNumber() winProbability?: number;
  @IsOptional() @IsDateString() expectedCloseDate?: string;
  @IsOptional() @IsString() notes?: string;
}
