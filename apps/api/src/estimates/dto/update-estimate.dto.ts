import { IsString, IsOptional, IsEnum } from 'class-validator';
import { EstimateStatus } from '@contractflow/database';

export class UpdateEstimateDto {
  @IsOptional() @IsString() title?: string;
  @IsOptional() @IsEnum(EstimateStatus) status?: EstimateStatus;
  @IsOptional() @IsString() notes?: string;
}
