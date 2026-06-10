'use client';

import { useEffect, useState } from 'react';
import { api, Customer } from '@/lib/api';
import { PageHeader } from '@/components/layout/page-header';
import { Search } from 'lucide-react';

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.getCustomers(search || undefined).then(setCustomers).catch(console.error);
  }, [search]);

  return (
    <div>
      <PageHeader title="Customers" description="Manage your customer relationships" />

      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search customers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-brand-500 outline-none"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {customers.map((customer) => (
          <div key={customer.id} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-slate-900">
                  {customer.firstName} {customer.lastName}
                </h3>
                {customer.companyName && (
                  <p className="text-sm text-slate-500">{customer.companyName}</p>
                )}
              </div>
              <div className="w-10 h-10 bg-brand-100 text-brand-700 rounded-full flex items-center justify-center text-sm font-bold">
                {customer.firstName[0]}{customer.lastName[0]}
              </div>
            </div>
            <div className="mt-4 space-y-1 text-sm text-slate-600">
              {customer.email && <p>{customer.email}</p>}
              {customer.phone && <p>{customer.phone}</p>}
              {customer.address && <p className="text-slate-400">{customer.address}</p>}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 flex gap-4 text-xs text-slate-500">
              <span>{customer._count?.opportunities || 0} opportunities</span>
              <span>{customer._count?.jobs || 0} jobs</span>
              <span>{customer._count?.invoices || 0} invoices</span>
            </div>
          </div>
        ))}
      </div>
      {customers.length === 0 && (
        <div className="text-center py-12 text-slate-500">No customers found</div>
      )}
    </div>
  );
}
