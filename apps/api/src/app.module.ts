import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { LeadsModule } from './leads/leads.module';
import { CustomersModule } from './customers/customers.module';
import { OpportunitiesModule } from './opportunities/opportunities.module';
import { EstimatesModule } from './estimates/estimates.module';
import { JobsModule } from './jobs/jobs.module';
import { InvoicesModule } from './invoices/invoices.module';
import { ScheduleModule } from './schedule/schedule.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { ActivitiesModule } from './activities/activities.module';
import { ProductsModule } from './products/products.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    LeadsModule,
    CustomersModule,
    OpportunitiesModule,
    EstimatesModule,
    JobsModule,
    InvoicesModule,
    ScheduleModule,
    DashboardModule,
    ActivitiesModule,
    ProductsModule,
  ],
})
export class AppModule {}
