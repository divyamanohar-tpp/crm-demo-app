'use client';

import { useEffect, useState } from 'react';
import { api, PipelineStage } from '@/lib/api';
import { PageHeader } from '@/components/layout/page-header';
import { formatCurrency } from '@contractflow/shared';
import { OPPORTUNITY_STAGE_LABELS } from '@contractflow/shared';

const STAGE_COLORS: Record<string, string> = {
  LEAD: 'border-t-slate-400',
  QUALIFIED: 'border-t-blue-500',
  INSPECTION: 'border-t-purple-500',
  PROPOSAL: 'border-t-amber-500',
  CONTRACT: 'border-t-indigo-500',
  WON: 'border-t-green-500',
  LOST: 'border-t-red-500',
};

export default function PipelinePage() {
  const [pipeline, setPipeline] = useState<PipelineStage[]>([]);

  useEffect(() => {
    api.getPipeline().then(setPipeline).catch(console.error);
  }, []);

  const totalPipeline = pipeline.reduce((sum, s) => sum + s.totalValue, 0);

  return (
    <div>
      <PageHeader
        title="Sales Pipeline"
        description={`Total pipeline value: ${formatCurrency(totalPipeline)}`}
      />

      <div className="flex gap-4 overflow-x-auto pb-4">
        {pipeline.map((stage) => (
          <div
            key={stage.stage}
            className={`flex-shrink-0 w-72 bg-white rounded-xl border border-slate-200 shadow-sm border-t-4 ${STAGE_COLORS[stage.stage] || ''}`}
          >
            <div className="px-4 py-3 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-900 text-sm">
                  {OPPORTUNITY_STAGE_LABELS[stage.stage]}
                </h3>
                <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                  {stage.opportunities.length}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">{formatCurrency(stage.totalValue)}</p>
            </div>
            <div className="p-3 space-y-2 min-h-[200px] max-h-[600px] overflow-y-auto">
              {stage.opportunities.map((opp) => (
                <div key={opp.id} className="bg-slate-50 rounded-lg p-3 border border-slate-100 hover:shadow-sm transition-shadow cursor-pointer">
                  <p className="font-medium text-sm text-slate-900">{opp.title}</p>
                  <p className="text-xs text-slate-500 mt-1">
                    {opp.customer.firstName} {opp.customer.lastName}
                    {opp.customer.companyName && ` · ${opp.customer.companyName}`}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm font-semibold text-brand-600">{formatCurrency(Number(opp.value))}</span>
                    <span className="text-xs text-slate-400">{opp.winProbability}%</span>
                  </div>
                </div>
              ))}
              {stage.opportunities.length === 0 && (
                <p className="text-xs text-slate-400 text-center py-8">No opportunities</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
