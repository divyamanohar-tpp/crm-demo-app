'use client';

import { useEffect, useState } from 'react';
import { api, DashboardStats } from '@/lib/api';
import { PageHeader } from '@/components/layout/page-header';
import { StatCard } from '@/components/ui/stat-card';
import { StatusBadge } from '@/components/ui/status-badge';
import { formatCurrency, formatDateTime } from '@contractflow/shared';
import { Users, Briefcase, TrendingUp, DollarSign, Target, Receipt } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    api.getDashboardStats().then(setStats).catch(console.error);
  }, []);

  if (!stats) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-4 border-brand-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Dashboard" description="Overview of your business performance" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <StatCard title="Active Leads" value={stats.leads} icon={Users} color="blue" />
        <StatCard title="Active Jobs" value={stats.activeJobs} icon={Briefcase} color="amber" />
        <StatCard
          title="Pipeline Value"
          value={formatCurrency(stats.pipelineValue)}
          subtitle={`${stats.openOpportunities} open opportunities`}
          icon={TrendingUp}
          color="green"
        />
        <StatCard title="Customers" value={stats.customers} icon={Users} color="purple" />
        <StatCard title="Win Rate" value={`${stats.winRate}%`} icon={Target} color="green" />
        <StatCard
          title="Unpaid Invoices"
          value={formatCurrency(stats.unpaidInvoices.total)}
          subtitle={`${stats.unpaidInvoices.count} invoices`}
          icon={Receipt}
          color="red"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">Recent Leads</h2>
            <Link href="/leads" className="text-sm text-brand-600 hover:text-brand-700">View all</Link>
          </div>
          <div className="divide-y divide-slate-100">
            {stats.recentLeads.map((lead) => (
              <div key={lead.id} className="px-6 py-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-900">{lead.firstName} {lead.lastName}</p>
                  <p className="text-sm text-slate-500">{lead.email || lead.phone || 'No contact info'}</p>
                </div>
                <StatusBadge status={lead.status} />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="px-6 py-4 border-b border-slate-200">
            <h2 className="font-semibold text-slate-900">Recent Activity</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {stats.recentActivities.map((activity) => (
              <div key={activity.id} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-slate-900 text-sm">{activity.title}</p>
                  <span className="text-xs text-slate-400">{formatDateTime(activity.createdAt)}</span>
                </div>
                {activity.content && (
                  <p className="text-sm text-slate-500 mt-1">{activity.content}</p>
                )}
                {activity.user && (
                  <p className="text-xs text-slate-400 mt-1">by {activity.user.name}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
