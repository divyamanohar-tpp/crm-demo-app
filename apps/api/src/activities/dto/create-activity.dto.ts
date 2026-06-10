import { IsString, IsOptional, IsEnum } from 'class-validator';
import { ActivityType } from '@contractflow/database';

export class CreateActivityDto {
  @IsString() entityType: string;
  @IsString() entityId: string;
  @IsEnum(ActivityType) type: ActivityType;
  @IsString() title: string;
  @IsOptional() @IsString() content?: string;
  @IsOptional() @IsString() leadId?: string;
  @IsOptional() @IsString() customerId?: string;
  @IsOptional() @IsString() opportunityId?: string;
  @IsOptional() @IsString() jobId?: string;
}
