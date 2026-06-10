export const LEAD_STATUSES = [
  'NEW',
  'CONTACTED',
  'APPOINTMENT_SCHEDULED',
  'INSPECTION_SCHEDULED',
  'PROPOSAL_SENT',
  'NEGOTIATION',
  'WON',
  'LOST',
] as const;

export const LEAD_STATUS_LABELS: Record<string, string> = {
  NEW: 'New',
  CONTACTED: 'Contacted',
  APPOINTMENT_SCHEDULED: 'Appointment Scheduled',
  INSPECTION_SCHEDULED: 'Inspection Scheduled',
  PROPOSAL_SENT: 'Proposal Sent',
  NEGOTIATION: 'Negotiation',
  WON: 'Won',
  LOST: 'Lost',
};

export const OPPORTUNITY_STAGES = [
  'LEAD',
  'QUALIFIED',
  'INSPECTION',
  'PROPOSAL',
  'CONTRACT',
  'WON',
  'LOST',
] as const;

export const OPPORTUNITY_STAGE_LABELS: Record<string, string> = {
  LEAD: 'Lead',
  QUALIFIED: 'Qualified',
  INSPECTION: 'Inspection',
  PROPOSAL: 'Proposal',
  CONTRACT: 'Contract',
  WON: 'Won',
  LOST: 'Lost',
};

export const JOB_STATUSES = [
  'SCHEDULED',
  'IN_PROGRESS',
  'WAITING_MATERIALS',
  'INSPECTION',
  'COMPLETED',
  'CLOSED',
] as const;

export const JOB_STATUS_LABELS: Record<string, string> = {
  SCHEDULED: 'Scheduled',
  IN_PROGRESS: 'In Progress',
  WAITING_MATERIALS: 'Waiting Materials',
  INSPECTION: 'Inspection',
  COMPLETED: 'Completed',
  CLOSED: 'Closed',
};

export const INVOICE_STATUSES = [
  'DRAFT',
  'SENT',
  'PAID',
  'PARTIALLY_PAID',
  'OVERDUE',
] as const;

export const INVOICE_STATUS_LABELS: Record<string, string> = {
  DRAFT: 'Draft',
  SENT: 'Sent',
  PAID: 'Paid',
  PARTIALLY_PAID: 'Partially Paid',
  OVERDUE: 'Overdue',
};

export const USER_ROLE_LABELS: Record<string, string> = {
  SUPER_ADMIN: 'Super Admin',
  OWNER: 'Owner',
  SALES_REP: 'Sales Rep',
  PROJECT_MANAGER: 'Project Manager',
  CREW_MEMBER: 'Crew Member',
  CUSTOMER: 'Customer',
};

export function formatCurrency(amount: number | string): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(num);
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(date));
}

export function formatDateTime(date: string | Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(date));
}
