'use client';

import { useState } from 'react';
import { mockVendors, mockOverlapGroups } from '@/lib/mock-data';
import {
  Layers,
  ArrowRight,
  Scissors,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
  DollarSign,
  AlertTriangle,
  TrendingDown,
} from 'lucide-react';

export default function InsightsClient() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const totalOverlapSpend = mockOverlapGroups.reduce((sum, g) => {
    const vendorSpend = g.vendor_ids.reduce((s, vid) => {
      const v = mockVendors.find((v) => v.id === vid);
      return s + (v?.annual_spend ?? 0);
    }, 0);
    return sum + vendorSpend;
  }, 0);

  const totalConsolidationSavings = mockOverlapGroups.reduce(
    (sum, g) => sum + g.estimated_savings,
    0
  );

  const overlapPercentage = Math.round(
    (totalConsolidationSavings / totalOverlapSpend) * 100
  );

  function toggleExpand(id: string) {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <>
      {/* Header */}
      <div className="mb-8 animate-fade-in-up">
        <p className="text-xs font-semibold tracking-widest text-amber-400 uppercase mb-1">Feature Overlap</p>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Redundant Tools</h1>
        <p className="text-slate-400">
          Consolidate overlapping tools and recover wasted spend.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 animate-fade-in-up animation-delay-100">
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-5">
          <p className="text-slate-400 text-xs uppercase tracking-wide">Overlap Groups</p>
          <p className="text-3xl font-bold mt-1 text-amber-400">{mockOverlapGroups.length}</p>
          <p className="text-sm text-slate-500 mt-1">categories with redundancy</p>
        </div>
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-5">
          <p className="text-slate-400 text-xs uppercase tracking-wide">Redundant Spend</p>
          <p className="text-3xl font-bold mt-1 text-red-400">${totalOverlapSpend.toLocaleString()}</p>
          <p className="text-sm text-slate-500 mt-1">across overlapping tools</p>
        </div>
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-5">
          <p className="text-slate-400 text-xs uppercase tracking-wide">Consolidation Savings</p>
          <p className="text-3xl font-bold mt-1 text-emerald-400">${totalConsolidationSavings.toLocaleString()}</p>
          <p className="text-sm text-emerald-400/70 mt-1">
            <TrendingDown className="w-3 h-3 inline mr-1" />
            {overlapPercentage}% of overlap spend recoverable
          </p>
        </div>
      </div>

      {/* Overlap Groups */}
      <div className="space-y-4 animate-fade-in-up animation-delay-200">
        {mockOverlapGroups.map((group) => {
          const vendors = group.vendor_ids
            .map((vid) => mockVendors.find((v) => v.id === vid))
            .filter(Boolean) as typeof mockVendors;
          const combinedSpend = vendors.reduce((s, v) => s + v.annual_spend, 0);
          const isExpanded = expanded[group.id] ?? false;
          const savingsPercent = Math.round((group.estimated_savings / combinedSpend) * 100);

          return (
            <div key={group.id} className="rounded-xl bg-slate-900 border border-slate-800">
              {/* Header */}
              <div className="p-5 pb-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
                      <h3 className="text-lg font-semibold text-white">{group.name}</h3>
                      <span className="text-[10px] bg-emerald-800 text-emerald-200 px-2 py-0.5 rounded-full font-medium">
                        Save ${group.estimated_savings.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 ml-8">{group.description}</p>
                  </div>
                  <button
                    className="text-slate-400 hover:text-white transition-colors p-1"
                    onClick={() => toggleExpand(group.id)}
                  >
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="px-5 pb-5">
                {/* Vendor pills */}
                <div className="flex flex-wrap gap-3 mb-4">
                  {vendors.map((v) => {
                    const isKeep = v.vendor_name === group.recommendation.keep;
                    const isCut = group.recommendation.cut.includes(v.vendor_name);

                    return (
                      <div
                        key={v.id}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${
                          isKeep
                            ? 'bg-emerald-950/50 border-emerald-800'
                            : isCut
                            ? 'bg-red-950/30 border-red-900/50'
                            : 'bg-slate-800 border-slate-700'
                        }`}
                      >
                        {isKeep && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                        {isCut && <XCircle className="w-4 h-4 text-red-400 shrink-0" />}
                        <div>
                          <p className="text-sm font-medium text-slate-100">{v.vendor_name}</p>
                          <p className="text-xs text-slate-400">${v.annual_spend.toLocaleString()}/yr</p>
                        </div>
                      </div>
                    );
                  })}

                  <div className="flex items-center px-3">
                    <ArrowRight className="w-4 h-4 text-slate-600 mr-2" />
                    <div className="flex items-center gap-1.5">
                      <DollarSign className="w-4 h-4 text-emerald-400" />
                      <span className="text-sm font-semibold text-emerald-400">
                        ${combinedSpend.toLocaleString()}/yr combined
                      </span>
                    </div>
                  </div>
                </div>

                {/* Savings bar */}
                <div className="mb-4">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                    <span>Potential savings</span>
                    <span>{savingsPercent}% of group spend</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                      style={{ width: `${savingsPercent}%` }}
                    />
                  </div>
                </div>

                {/* Expanded details */}
                {isExpanded && (
                  <div className="mt-4 space-y-4 border-t border-slate-800 pt-4">
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-wide mb-2">Overlapping Features</p>
                      <div className="flex flex-wrap gap-2">
                        {group.overlap_features.map((f) => (
                          <span key={f} className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded font-normal">
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="bg-slate-800/60 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Scissors className="w-4 h-4 text-emerald-400" />
                        <p className="text-sm font-semibold text-slate-100">Recommendation</p>
                      </div>
                      <p className="text-sm text-slate-300">{group.recommendation.reason}</p>
                      <div className="flex items-center gap-4 mt-3">
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-xs text-emerald-400 font-medium">Keep: {group.recommendation.keep}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <XCircle className="w-3.5 h-3.5 text-red-400" />
                          <span className="text-xs text-red-400 font-medium">Cut: {group.recommendation.cut.join(', ')}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
