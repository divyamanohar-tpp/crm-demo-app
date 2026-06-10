'use client';

import { useEffect, useState } from 'react';
import { api, Invoice } from '@/lib/api';
import { PageHeader } from '@/components/layout/page-header';
import { StatusBadge } from '@/components/ui/status-badge';
import { INVOICE_STATUSES, INVOICE_STATUS_LABELS, formatCurrency, formatDate } from '@contractflow/shared';

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    api.getInvoices(statusFilter || undefined).then(setInvoices).catch(console.error);
  }, [statusFilter]);

  const totalOutstanding = invoices
    .filter((i) => ['SENT', 'OVERDUE', 'PARTIALLY_PAID'].includes(i.status))
    .reduce((sum, i) => sum + Number(i.totalAmount), 0);

  return (
    <div>
      <PageHeader
        title="Invoices"
        description={`Outstanding: ${formatCurrency(totalOutstanding)}`}
      />

      <div className="mb-6">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-brand-500 outline-none"
        >
          <option value="">All Statuses</option>
          {INVOICE_STATUSES.map((s) => (
            <option key={s} value={s}>{INVOICE_STATUS_LABELS[s]}</option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase">Invoice #</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase">Customer</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase">Job</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase">Status</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase">Due Date</th>
              <th className="text-right px-6 py-3 text-xs font-medium text-slate-500 uppercase">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {invoices.map((inv) => (
              <tr key={inv.id} className="hover:bg-slate-50">
                <td className="px-6 py-4 font-mono text-sm text-slate-600">{inv.invoiceNumber}</td>
                <td className="px-6 py-4">
                  <p className="font-medium text-slate-900">
                    {inv.customer.firstName} {inv.customer.lastName}
                  </p>
                  {inv.customer.companyName && (
                    <p className="text-sm text-slate-500">{inv.customer.companyName}</p>
                  )}
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {inv.job ? `${inv.job.jobNumber}` : '—'}
                </td>
                <td className="px-6 py-4"><StatusBadge status={inv.status} /></td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {inv.dueDate ? formatDate(inv.dueDate) : '—'}
                </td>
                <td className="px-6 py-4 text-right font-semibold text-slate-900">
                  {formatCurrency(Number(inv.totalAmount))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {invoices.length === 0 && (
          <div className="text-center py-12 text-slate-500">No invoices found</div>
        )}
      </div>
    </div>
  );
}
