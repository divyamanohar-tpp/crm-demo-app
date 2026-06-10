import { PrismaClient, UserRole, LeadStatus, LeadSource, OpportunityStage, JobStatus, InvoiceStatus, EstimateStatus } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('password123', 10);

  const company = await prisma.company.upsert({
    where: { slug: 'summit-roofing' },
    update: {},
    create: {
      name: 'Summit Roofing & Construction',
      slug: 'summit-roofing',
      subscriptionPlan: 'PROFESSIONAL',
    },
  });

  const owner = await prisma.user.upsert({
    where: { email: 'owner@summitroofing.com' },
    update: {},
    create: {
      email: 'owner@summitroofing.com',
      password,
      name: 'Mike Johnson',
      role: UserRole.OWNER,
      companyId: company.id,
    },
  });

  const salesRep = await prisma.user.upsert({
    where: { email: 'sales@summitroofing.com' },
    update: {},
    create: {
      email: 'sales@summitroofing.com',
      password,
      name: 'Sarah Chen',
      role: UserRole.SALES_REP,
      companyId: company.id,
    },
  });

  const pm = await prisma.user.upsert({
    where: { email: 'pm@summitroofing.com' },
    update: {},
    create: {
      email: 'pm@summitroofing.com',
      password,
      name: 'David Martinez',
      role: UserRole.PROJECT_MANAGER,
      companyId: company.id,
    },
  });

  const crew = await prisma.user.upsert({
    where: { email: 'crew@summitroofing.com' },
    update: {},
    create: {
      email: 'crew@summitroofing.com',
      password,
      name: 'James Wilson',
      role: UserRole.CREW_MEMBER,
      companyId: company.id,
    },
  });

  const products = await Promise.all([
    prisma.product.create({
      data: { companyId: company.id, name: 'Architectural Shingles', unitPrice: 4.50, unit: 'sq ft', category: 'Materials' },
    }),
    prisma.product.create({
      data: { companyId: company.id, name: 'Underlayment', unitPrice: 0.85, unit: 'sq ft', category: 'Materials' },
    }),
    prisma.product.create({
      data: { companyId: company.id, name: 'Roofing Labor', unitPrice: 75, unit: 'hour', category: 'Labor', isLabor: true },
    }),
    prisma.product.create({
      data: { companyId: company.id, name: 'Gutter Installation', unitPrice: 12, unit: 'linear ft', category: 'Services' },
    }),
    prisma.product.create({
      data: { companyId: company.id, name: 'Tear-off & Disposal', unitPrice: 1.25, unit: 'sq ft', category: 'Services' },
    }),
  ]);

  const leads = await Promise.all([
    prisma.lead.create({
      data: {
        companyId: company.id,
        ownerId: salesRep.id,
        firstName: 'Robert',
        lastName: 'Thompson',
        email: 'robert.t@email.com',
        phone: '(555) 234-5678',
        address: '1234 Oak Street',
        city: 'Denver',
        state: 'CO',
        zip: '80202',
        source: LeadSource.GOOGLE_ADS,
        status: LeadStatus.NEW,
        score: 78,
        notes: 'Interested in full roof replacement. 2,400 sq ft home.',
      },
    }),
    prisma.lead.create({
      data: {
        companyId: company.id,
        ownerId: salesRep.id,
        firstName: 'Jennifer',
        lastName: 'Adams',
        email: 'j.adams@email.com',
        phone: '(555) 345-6789',
        address: '567 Maple Ave',
        city: 'Boulder',
        state: 'CO',
        zip: '80301',
        source: LeadSource.FACEBOOK,
        status: LeadStatus.APPOINTMENT_SCHEDULED,
        score: 85,
      },
    }),
    prisma.lead.create({
      data: {
        companyId: company.id,
        ownerId: salesRep.id,
        firstName: 'Michael',
        lastName: 'Garcia',
        companyName: 'Garcia Properties LLC',
        email: 'm.garcia@garciaprop.com',
        phone: '(555) 456-7890',
        source: LeadSource.REFERRAL,
        status: LeadStatus.PROPOSAL_SENT,
        score: 92,
      },
    }),
    prisma.lead.create({
      data: {
        companyId: company.id,
        ownerId: salesRep.id,
        firstName: 'Lisa',
        lastName: 'Park',
        email: 'lisa.park@email.com',
        phone: '(555) 567-8901',
        source: LeadSource.WEBSITE,
        status: LeadStatus.CONTACTED,
        score: 65,
      },
    }),
    prisma.lead.create({
      data: {
        companyId: company.id,
        firstName: 'Thomas',
        lastName: 'Baker',
        email: 't.baker@email.com',
        source: LeadSource.MANUAL,
        status: LeadStatus.LOST,
        score: 30,
      },
    }),
  ]);

  const customers = await Promise.all([
    prisma.customer.create({
      data: {
        companyId: company.id,
        firstName: 'Michael',
        lastName: 'Garcia',
        companyName: 'Garcia Properties LLC',
        email: 'm.garcia@garciaprop.com',
        phone: '(555) 456-7890',
        address: '890 Commerce Blvd',
        city: 'Denver',
        state: 'CO',
        zip: '80205',
      },
    }),
    prisma.customer.create({
      data: {
        companyId: company.id,
        firstName: 'Amanda',
        lastName: 'Foster',
        email: 'a.foster@email.com',
        phone: '(555) 678-9012',
        address: '234 Pine Road',
        city: 'Aurora',
        state: 'CO',
        zip: '80012',
      },
    }),
    prisma.customer.create({
      data: {
        companyId: company.id,
        firstName: 'Richard',
        lastName: 'Hayes',
        email: 'r.hayes@email.com',
        phone: '(555) 789-0123',
        address: '456 Elm Court',
        city: 'Lakewood',
        state: 'CO',
        zip: '80226',
      },
    }),
  ]);

  const opportunities = await Promise.all([
    prisma.opportunity.create({
      data: {
        companyId: company.id,
        customerId: customers[0].id,
        leadId: leads[2].id,
        title: 'Commercial Roof Replacement - Garcia Properties',
        stage: OpportunityStage.PROPOSAL,
        value: 45000,
        winProbability: 75,
      },
    }),
    prisma.opportunity.create({
      data: {
        companyId: company.id,
        customerId: customers[1].id,
        title: 'Residential Re-roof - Foster Residence',
        stage: OpportunityStage.QUALIFIED,
        value: 18500,
        winProbability: 60,
      },
    }),
    prisma.opportunity.create({
      data: {
        companyId: company.id,
        customerId: customers[2].id,
        title: 'Storm Damage Repair - Hayes Home',
        stage: OpportunityStage.INSPECTION,
        value: 12000,
        winProbability: 80,
      },
    }),
    prisma.opportunity.create({
      data: {
        companyId: company.id,
        customerId: customers[0].id,
        title: 'Gutter System Upgrade',
        stage: OpportunityStage.WON,
        value: 8500,
        winProbability: 100,
      },
    }),
  ]);

  const estimate = await prisma.estimate.create({
    data: {
      companyId: company.id,
      opportunityId: opportunities[0].id,
      title: 'Commercial Roof Replacement Estimate',
      status: EstimateStatus.SENT,
      subtotal: 42000,
      taxRate: 0.0825,
      taxAmount: 3465,
      totalAmount: 45465,
      validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      lineItems: {
        create: [
          { description: 'Tear-off & Disposal', quantity: 5000, unitPrice: 1.25, total: 6250, sortOrder: 0 },
          { description: 'Architectural Shingles', quantity: 5000, unitPrice: 4.50, total: 22500, sortOrder: 1 },
          { description: 'Underlayment', quantity: 5000, unitPrice: 0.85, total: 4250, sortOrder: 2 },
          { description: 'Roofing Labor (120 hrs)', quantity: 120, unitPrice: 75, total: 9000, sortOrder: 3 },
        ],
      },
    },
  });

  const job = await prisma.job.create({
    data: {
      companyId: company.id,
      customerId: customers[0].id,
      projectManagerId: pm.id,
      jobNumber: 'JOB-2024-001',
      title: 'Gutter System Upgrade - Garcia Properties',
      address: '890 Commerce Blvd, Denver, CO 80205',
      scope: 'Remove existing gutters, install seamless aluminum gutters with leaf guards on all downspouts.',
      status: JobStatus.IN_PROGRESS,
      scheduledStart: new Date(),
      scheduledEnd: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      crewAssignments: {
        create: [{ userId: crew.id, role: 'Lead Installer' }],
      },
      workOrders: {
        create: [
          {
            title: 'Gutter Removal & Prep',
            description: 'Remove old gutters, inspect fascia boards',
            status: 'COMPLETED',
          },
          {
            title: 'Gutter Installation',
            description: 'Install new seamless gutters and downspouts',
            status: 'IN_PROGRESS',
          },
        ],
      },
    },
  });

  await prisma.job.create({
    data: {
      companyId: company.id,
      customerId: customers[1].id,
      projectManagerId: pm.id,
      jobNumber: 'JOB-2024-002',
      title: 'Residential Re-roof - Foster Residence',
      address: '234 Pine Road, Aurora, CO 80012',
      status: JobStatus.SCHEDULED,
      scheduledStart: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      scheduledEnd: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    },
  });

  await prisma.invoice.create({
    data: {
      companyId: company.id,
      customerId: customers[0].id,
      jobId: job.id,
      invoiceNumber: 'INV-2024-001',
      status: InvoiceStatus.SENT,
      subtotal: 4250,
      taxRate: 0.0825,
      taxAmount: 350.63,
      totalAmount: 4600.63,
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      lineItems: {
        create: [
          { description: 'Gutter Installation (350 linear ft)', quantity: 350, unitPrice: 12, total: 4200, sortOrder: 0 },
          { description: 'Materials & Hardware', quantity: 1, unitPrice: 50, total: 50, sortOrder: 1 },
        ],
      },
    },
  });

  await prisma.scheduleEvent.createMany({
    data: [
      {
        jobId: job.id,
        title: 'Gutter Installation - Garcia Properties',
        startTime: new Date(),
        endTime: new Date(Date.now() + 8 * 60 * 60 * 1000),
        color: '#3B82F6',
      },
      {
        title: 'Site Inspection - Hayes Home',
        startTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000),
        color: '#10B981',
      },
      {
        title: 'Sales Meeting',
        startTime: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000 + 9 * 60 * 60 * 1000),
        endTime: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000 + 10 * 60 * 60 * 1000),
        color: '#8B5CF6',
      },
    ],
  });

  await prisma.activity.createMany({
    data: [
      { entityType: 'lead', entityId: leads[0].id, leadId: leads[0].id, type: 'NOTE', title: 'Lead created', content: 'New lead from Google Ads campaign', userId: salesRep.id },
      { entityType: 'lead', entityId: leads[1].id, leadId: leads[1].id, type: 'CALL', title: 'Initial contact call', content: 'Scheduled inspection for next Tuesday', userId: salesRep.id },
      { entityType: 'opportunity', entityId: opportunities[0].id, opportunityId: opportunities[0].id, type: 'EMAIL', title: 'Estimate sent', content: 'Sent commercial roof estimate via email', userId: salesRep.id },
      { entityType: 'job', entityId: job.id, jobId: job.id, type: 'STATUS_CHANGE', title: 'Job started', content: 'Status changed to In Progress', userId: pm.id },
    ],
  });

  console.log('Seed completed successfully!');
  console.log('\nDemo accounts (password: password123):');
  console.log('  Owner:      owner@summitroofing.com');
  console.log('  Sales Rep:  sales@summitroofing.com');
  console.log('  PM:         pm@summitroofing.com');
  console.log('  Crew:       crew@summitroofing.com');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
