'use client';

import { PageHeader } from '@/components/layout/page-header';
import { useAuth } from '@/lib/auth';
import { USER_ROLE_LABELS } from '@contractflow/shared';

export default function SettingsPage() {
  const { user } = useAuth();

  return (
    <div>
      <PageHeader title="Settings" description="Manage your account and company settings" />

      <div className="max-w-2xl space-y-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h3 className="font-semibold text-slate-900 mb-4">Profile</h3>
          <dl className="space-y-3">
            <div className="flex justify-between">
              <dt className="text-sm text-slate-500">Name</dt>
              <dd className="text-sm font-medium text-slate-900">{user?.name}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-sm text-slate-500">Email</dt>
              <dd className="text-sm font-medium text-slate-900">{user?.email}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-sm text-slate-500">Role</dt>
              <dd className="text-sm font-medium text-slate-900">{USER_ROLE_LABELS[user?.role || ''] || user?.role}</dd>
            </div>
          </dl>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h3 className="font-semibold text-slate-900 mb-4">Company</h3>
          <dl className="space-y-3">
            <div className="flex justify-between">
              <dt className="text-sm text-slate-500">Company Name</dt>
              <dd className="text-sm font-medium text-slate-900">{user?.company?.name}</dd>
            </div>
          </dl>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h3 className="font-semibold text-slate-900 mb-2">Integrations</h3>
          <p className="text-sm text-slate-500 mb-4">Connect third-party services to ContractFlow</p>
          <div className="space-y-3">
            {['Stripe Payments', 'Twilio SMS', 'Google Ads', 'Facebook Lead Ads', 'AWS S3 Storage'].map((integration) => (
              <div key={integration} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                <span className="text-sm text-slate-700">{integration}</span>
                <span className="text-xs bg-slate-100 text-slate-500 px-2 py-1 rounded">Coming Soon</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
