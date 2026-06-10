import clsx from 'clsx';
import {
  LEAD_STATUS_LABELS,
  OPPORTUNITY_STAGE_LABELS,
  JOB_STATUS_LABELS,
  INVOICE_STATUS_LABELS,
} from '@contractflow/shared';

const STATUS_COLORS: Record<string, string> = {
  NEW: 'bg-blue-100 text-blue-800',
  CONTACTED: 'bg-cyan-100 text-cyan-800',
  APPOINTMENT_SCHEDULED: 'bg-indigo-100 text-indigo-800',
  INSPECTION_SCHEDULED: 'bg-purple-100 text-purple-800',
  PROPOSAL_SENT: 'bg-amber-100 text-amber-800',
  NEGOTIATION: 'bg-orange-100 text-orange-800',
  WON: 'bg-green-100 text-green-800',
  LOST: 'bg-red-100 text-red-800',
  LEAD: 'bg-slate-100 text-slate-800',
  QUALIFIED: 'bg-blue-100 text-blue-800',
  INSPECTION: 'bg-purple-100 text-purple-800',
  PROPOSAL: 'bg-amber-100 text-amber-800',
  CONTRACT: 'bg-indigo-100 text-indigo-800',
  SCHEDULED: 'bg-blue-100 text-blue-800',
  IN_PROGRESS: 'bg-amber-100 text-amber-800',
  WAITING_MATERIALS: 'bg-orange-100 text-orange-800',
  COMPLETED: 'bg-green-100 text-green-800',
  CLOSED: 'bg-slate-100 text-slate-800',
  DRAFT: 'bg-slate-100 text-slate-800',
  SENT: 'bg-blue-100 text-blue-800',
  PAID: 'bg-green-100 text-green-800',
  PARTIALLY_PAID: 'bg-amber-100 text-amber-800',
  OVERDUE: 'bg-red-100 text-red-800',
  APPROVED: 'bg-green-100 text-green-800',
  REJECTED: 'bg-red-100 text-red-800',
  PENDING: 'bg-slate-100 text-slate-800',
};

const ALL_LABELS = {
  ...LEAD_STATUS_LABELS,
  ...OPPORTUNITY_STAGE_LABELS,
  ...JOB_STATUS_LABELS,
  ...INVOICE_STATUS_LABELS,
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={clsx('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium', STATUS_COLORS[status] || 'bg-gray-100 text-gray-800')}>
      {ALL_LABELS[status] || status}
    </span>
  );
}
