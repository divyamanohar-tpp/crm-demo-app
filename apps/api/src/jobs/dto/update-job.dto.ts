import { IsString, IsOptional, IsEnum, IsDateString } from 'class-validator';
import { JobStatus } from '@contractflow/database';

export class UpdateJobDto {
  @IsOptional() @IsString() title?: string;
  @IsOptional() @IsString() address?: string;
  @IsOptional() @IsString() scope?: string;
  @IsOptional() @IsString() projectManagerId?: string;
  @IsOptional() @IsEnum(JobStatus) status?: JobStatus;
  @IsOptional() @IsDateString() scheduledStart?: string;
  @IsOptional() @IsDateString() scheduledEnd?: string;
}
