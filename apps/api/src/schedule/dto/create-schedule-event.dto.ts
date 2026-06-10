import { IsString, IsOptional, IsBoolean, IsDateString } from 'class-validator';

export class CreateScheduleEventDto {
  @IsOptional() @IsString() jobId?: string;
  @IsString() title: string;
  @IsOptional() @IsString() description?: string;
  @IsDateString() startTime: string;
  @IsDateString() endTime: string;
  @IsOptional() @IsBoolean() allDay?: boolean;
  @IsOptional() @IsString() color?: string;
}
