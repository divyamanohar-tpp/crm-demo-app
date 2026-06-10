import { IsString, IsOptional, IsEnum, IsArray, IsDateString } from 'class-validator';
import { JobStatus } from '@contractflow/database';

export class CreateJobDto {
  @IsString() customerId: string;
  @IsOptional() @IsString() projectManagerId?: string;
  @IsOptional() @IsString() jobNumber?: string;
  @IsString() title: string;
  @IsOptional() @IsString() address?: string;
  @IsOptional() @IsString() scope?: string;
  @IsOptional() @IsEnum(JobStatus) status?: JobStatus;
  @IsOptional() @IsDateString() scheduledStart?: string;
  @IsOptional() @IsDateString() scheduledEnd?: string;
  @IsOptional() @IsArray() crewIds?: string[];
}
