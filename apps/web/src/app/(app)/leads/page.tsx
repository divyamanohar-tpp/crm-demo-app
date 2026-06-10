'use client';

import { useEffect, useState } from 'react';
import { api, Lead } from '@/lib/api';
import { PageHeader } from '@/components/layout/page-header';
import { StatusBadge } from '@/components/ui/status-badge';
import { LEAD_STATUSES, LEAD_STATUS_LABELS } from '@contractflow/shared';
import { Plus, Search } from 'lucide-react';

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', source: 'MANUAL' });

  const loadLeads = () => {
    api.getLeads({ search: search || undefined, status: statusFilter || undefined })
      .then(setLeads)
      .catch(console.error);
  };

  useEffect(() => { loadLeads(); }, [search, statusFilter]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.createLead(form);
    setShowCreate(false);
    setForm({ firstName: '', lastName: '', email: '', phone: '', source: 'MANUAL' });
    loadLeads();
  };

  return (
    <div>
      <PageHeader
        title="Leads"
        description="Manage and track your sales leads"
        actions={
          <button
            onClick={() => setShowCreate(true)}
            className="flex items-center gap-2 bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-700"
          >
            <Plus className="w-4 h-4" /> New Lead
          </button>
        }
      />

      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search leads..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-brand-500 outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-brand-500 outline-none"
        >
          <option value="">All Statuses</option>
          {LEAD_STATUSES.map((s) => (
            <option key={s} value={s}>{LEAD_STATUS_LABELS[s]}</option>
          ))}
        </select>
      </div>

      {showCreate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <form onSubmit={handleCreate} className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
            <h3 className="text-lg font-semibold mb-4">Create New Lead</h3>
            <div className="space-y-3">
              <input placeholder="First Name" required value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} className="w-full px-3 py-2 border rounded-lg text-sm" />
              <input placeholder="Last Name" required value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} className="w-full px-3 py-2 border rounded-lg text-sm" />
              <input placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2 border rounded-lg text-sm" />
              <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3 py-2 border rounded-lg text-sm" />
            </div>
            <div className="flex gap-3 mt-6">
              <button type="button" onClick={() => setShowCreate(false)} className="flex-1 px-4 py-2 border rounded-lg text-sm">Cancel</button>
              <button type="submit" className="flex-1 px-4 py-2 bg-brand-600 text-white rounded-lg text-sm">Create</button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase">Name</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase">Contact</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase">Source</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase">Status</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase">Score</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase">Assigned</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-slate-50">
                <td className="px-6 py-4">
                  <p className="font-medium text-slate-900">{lead.firstName} {lead.lastName}</p>
                  {lead.companyName && <p className="text-sm text-slate-500">{lead.companyName}</p>}
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {lead.email && <p>{lead.email}</p>}
                  {lead.phone && <p>{lead.phone}</p>}
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{lead.source.replace(/_/g, ' ')}</td>
                <td className="px-6 py-4"><StatusBadge status={lead.status} /></td>
                <td className="px-6 py-4">
                  {lead.score != null && (
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-500 rounded-full" style={{ width: `${lead.score}%` }} />
                      </div>
                      <span className="text-sm text-slate-600">{lead.score}</span>
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{lead.owner?.name || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {leads.length === 0 && (
          <div className="text-center py-12 text-slate-500">No leads found</div>
        )}
      </div>
    </div>
  );
}
