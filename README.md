# ContractFlow

A CRM, Job Management, Estimation, Scheduling, and Invoicing platform for Roofing, Construction, Home Services, Solar, HVAC, Plumbing, and General Contractors.

## Tech Stack

- **Frontend:** Next.js 15, React 19, TypeScript, Tailwind CSS 4
- **Backend:** NestJS 11, PostgreSQL, Prisma ORM
- **Infrastructure:** Docker (PostgreSQL + Redis)

## Getting Started

### Prerequisites

- Node.js 20+
- Docker & Docker Compose

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Copy environment variables
cp .env.example .env

# 3. Start database services (PostgreSQL on port 5434, Redis on 6380)
docker compose up -d

# 4. Generate Prisma client and push schema
npm run db:generate
npm run db:push

# 5. Seed demo data
npm run db:seed

# 6. Start development servers
npm run dev
```

- **Web App:** http://localhost:3000
- **API:** http://localhost:3002/api

### Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Owner | owner@summitroofing.com | password123 |
| Sales Rep | sales@summitroofing.com | password123 |
| Project Manager | pm@summitroofing.com | password123 |
| Crew Member | crew@summitroofing.com | password123 |

## Modules

| Module | Status |
|--------|--------|
| Lead Management | ✅ CRUD, search, filters, status tracking |
| CRM / Customers | ✅ Profiles, activity timeline |
| Opportunity Pipeline | ✅ Kanban board view |
| Estimation Engine | ✅ Line items, taxes, totals |
| Job Management | ✅ Status tracking, crew assignments |
| Scheduling | ✅ Calendar view, events |
| Invoicing | ✅ Status tracking, line items |
| Authentication | ✅ JWT, multi-tenant |
| Dashboard | ✅ KPIs, recent activity |
| Contracts | 🔲 Schema ready |
| Work Orders | 🔲 Schema ready |
| Payments (Stripe) | 🔲 Planned |
| Customer Portal | 🔲 Planned |
| Communication Hub | 🔲 Planned |
| AI Features | 🔲 Planned |
| Mobile App | 🔲 Planned |

## Project Structure

```
contractflow/
├── apps/
│   ├── api/          # NestJS REST API
│   └── web/          # Next.js frontend
├── packages/
│   ├── database/     # Prisma schema & migrations
│   └── shared/       # Shared types & utilities
├── docker-compose.yml
└── package.json
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/login | Login |
| POST | /api/auth/register | Register new company |
| GET | /api/dashboard/stats | Dashboard KPIs |
| GET/POST | /api/leads | Lead management |
| GET/POST | /api/customers | Customer management |
| GET | /api/opportunities/pipeline | Pipeline kanban data |
| GET/POST | /api/estimates | Estimates |
| GET/POST | /api/jobs | Job management |
| GET/POST | /api/invoices | Invoicing |
| GET/POST | /api/schedule | Calendar events |
