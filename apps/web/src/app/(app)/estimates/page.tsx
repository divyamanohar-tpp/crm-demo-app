'use client';

import { useEffect, useState } from 'react';
import { api, Estimate } from '@/lib/api';
import { PageHeader } from '@/components/layout/page-header';
import { StatusBadge } from '@/components/ui/status-badge';
import { formatCurrency } from '@contractflow/shared';

export default function EstimatesPage() {
  const [estimates, setEstimates] = useState<Estimate[]>([]);

  useEffect(() => {
    api.getEstimates().then(setEstimates).catch(console.error);
  }, []);

  return (
    <div>
      <PageHeader title="Estimates" description="Create and manage project estimates" />

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase">Title</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase">Customer</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase">Status</th>
              <th className="text-right px-6 py-3 text-xs font-medium text-slate-500 uppercase">Total</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase">Line Items</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {estimates.map((est) => (
              <tr key={est.id} className="hover:bg-slate-50">
                <td className="px-6 py-4 font-medium text-slate-900">{est.title}</td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {est.opportunity?.customer
                    ? `${est.opportunity.customer.firstName} ${est.opportunity.customer.lastName}`
                    : '—'}
                </td>
                <td className="px-6 py-4"><StatusBadge status={est.status} /></td>
                <td className="px-6 py-4 text-right font-semibold text-slate-900">
                  {formatCurrency(Number(est.totalAmount))}
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">{est.lineItems?.length || 0} items</td>
              </tr>
            ))}
          </tbody>
        </table>
        {estimates.length === 0 && (
          <div className="text-center py-12 text-slate-500">No estimates yet</div>
        )}
      </div>
    </div>
  );
}
