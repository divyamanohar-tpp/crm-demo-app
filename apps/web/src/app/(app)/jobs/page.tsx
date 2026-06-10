'use client';

import { useEffect, useState } from 'react';
import { api, Job } from '@/lib/api';
import { PageHeader } from '@/components/layout/page-header';
import { StatusBadge } from '@/components/ui/status-badge';
import { JOB_STATUSES, JOB_STATUS_LABELS, formatDate } from '@contractflow/shared';
import { MapPin, Users } from 'lucide-react';

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    api.getJobs(statusFilter || undefined).then(setJobs).catch(console.error);
  }, [statusFilter]);

  return (
    <div>
      <PageHeader title="Jobs" description="Track and manage active projects" />

      <div className="mb-6">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-brand-500 outline-none"
        >
          <option value="">All Statuses</option>
          {JOB_STATUSES.map((s) => (
            <option key={s} value={s}>{JOB_STATUS_LABELS[s]}</option>
          ))}
        </select>
      </div>

      <div className="space-y-4">
        {jobs.map((job) => (
          <div key={job.id} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-slate-400">{job.jobNumber}</span>
                  <StatusBadge status={job.status} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mt-1">{job.title}</h3>
                <p className="text-sm text-slate-500 mt-1">
                  {job.customer.firstName} {job.customer.lastName}
                  {job.customer.companyName && ` · ${job.customer.companyName}`}
                </p>
              </div>
              {job.projectManager && (
                <div className="text-right text-sm">
                  <p className="text-slate-400">Project Manager</p>
                  <p className="font-medium text-slate-700">{job.projectManager.name}</p>
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
              {job.address && (
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  {job.address}
                </div>
              )}
              {job.scheduledStart && (
                <span>Start: {formatDate(job.scheduledStart)}</span>
              )}
              {job.scheduledEnd && (
                <span>End: {formatDate(job.scheduledEnd)}</span>
              )}
              {job.crewAssignments && job.crewAssignments.length > 0 && (
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-slate-400" />
                  {job.crewAssignments.map((c) => c.user.name).join(', ')}
                </div>
              )}
            </div>
          </div>
        ))}
        {jobs.length === 0 && (
          <div className="text-center py-12 text-slate-500">No jobs found</div>
        )}
      </div>
    </div>
  );
}
