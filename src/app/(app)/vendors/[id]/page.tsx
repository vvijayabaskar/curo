'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ChevronRight,
  Sparkles,
  TrendingDown,
  Calendar,
  Users,
  ArrowLeft,
} from 'lucide-react';
import { vendors, type VendorStatus } from '@/lib/mockData';
import VendorSpendChart from './VendorSpendChart';

function StatusBadge({ status }: { status: VendorStatus }) {
  const styles: Record<VendorStatus, string> = {
    overpaying: 'bg-red-500/15 text-red-400 border-red-500/30',
    optimized: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    negotiating: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
    reviewing: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  };
  const labels: Record<VendorStatus, string> = {
    overpaying: 'Overpaying',
    optimized: 'Optimized',
    negotiating: 'Negotiating',
    reviewing: 'Reviewing',
  };
  return (
    <span className={`text-xs font-semibold border px-3 py-1 rounded-full ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}

export default function VendorDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const vendor = vendors.find((v) => v.id === id);

  if (!vendor) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <p className="text-slate-400 text-lg mb-4">Vendor not found</p>
        <Link href="/vendors" className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Vendors
        </Link>
      </div>
    );
  }

  const cards = [
    {
      label: 'You Currently Pay',
      value: vendor.annual_spend,
      color: 'text-red-400',
      bg: 'bg-red-950/20 border-red-700/30',
    },
    {
      label: 'Market Benchmark',
      value: vendor.benchmark_price,
      color: 'text-amber-400',
      bg: 'bg-amber-950/20 border-amber-700/30',
    },
    {
      label: 'Best Case (after negotiation)',
      value: vendor.annual_spend - vendor.potential_savings,
      color: 'text-emerald-400',
      bg: 'bg-emerald-950/20 border-emerald-700/30',
    },
  ];

  const savingsPct = vendor.annual_spend > 0
    ? Math.round((vendor.potential_savings / vendor.annual_spend) * 100)
    : 0;

  return (
    <div className="pb-24">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-xs text-slate-500 animate-fade-in">
        <Link href="/vendors" className="hover:text-slate-300 transition-colors">Vendors</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-slate-300">{vendor.vendor_name}</span>
      </nav>

      {/* Hero bar */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-fade-in-up">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-white tracking-tight">{vendor.vendor_name}</h1>
            <StatusBadge status={vendor.status} />
          </div>
          <p className="text-slate-400 text-sm">{vendor.category} · {vendor.users > 0 ? `${vendor.users} users` : 'Usage-based'} · {vendor.contract_term} contract</p>
        </div>
        <Link
          href={`/negotiate/${vendor.id}`}
          className="flex items-center gap-2 self-start sm:self-center px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-xl transition-all hover:shadow-lg hover:shadow-emerald-500/20"
        >
          Generate AI Email <Sparkles className="w-4 h-4" />
        </Link>
      </div>

      {/* Savings comparison cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 animate-fade-in-up animation-delay-100">
        {cards.map((card, i) => (
          <div key={i} className={`rounded-xl border p-5 ${card.bg}`}>
            <p className="text-slate-400 text-xs font-medium mb-2">{card.label}</p>
            <p className={`text-3xl font-bold ${card.color}`}>
              ${card.value.toLocaleString()}
            </p>
            <p className="text-slate-500 text-xs mt-1">per year</p>
          </div>
        ))}
      </div>

      {/* Savings highlight */}
      {vendor.potential_savings > 0 && (
        <div className="mb-8 flex items-center gap-4 rounded-xl border border-red-700/30 bg-red-950/10 px-5 py-4 animate-fade-in-up animation-delay-200">
          <TrendingDown className="w-5 h-5 text-red-400 flex-shrink-0" />
          <div>
            <p className="text-white font-medium text-sm">
              You&apos;re overpaying by{' '}
              <span className="text-red-400 font-bold">${vendor.potential_savings.toLocaleString()}/year</span>
              {' '}({savingsPct}% above benchmark)
            </p>
            <p className="text-slate-400 text-xs mt-0.5">
              Based on 2,400+ comparable contracts. Negotiating now could recover this amount.
            </p>
          </div>
        </div>
      )}

      {/* Spend history chart */}
      <div className="mb-8 rounded-xl bg-slate-900 border border-slate-800 p-5 animate-fade-in-up animation-delay-200">
        <h2 className="text-white font-semibold mb-1">Spend History</h2>
        <p className="text-slate-500 text-xs mb-4">Last 12 months</p>
        <VendorSpendChart data={vendor.spend_history} />
      </div>

      {/* Contract details */}
      <div className="mb-8 rounded-xl bg-slate-900 border border-slate-800 p-5 animate-fade-in-up animation-delay-300">
        <h2 className="text-white font-semibold mb-4">Contract Details</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <p className="text-slate-500 text-xs mb-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" /> Renewal Date
            </p>
            <p className="text-white text-sm font-medium">{vendor.renewal_date}</p>
          </div>
          <div>
            <p className="text-slate-500 text-xs mb-1">Days to Renewal</p>
            <p className={`text-sm font-medium ${vendor.daysToRenewal <= 30 ? 'text-amber-400' : vendor.daysToRenewal <= 60 ? 'text-amber-500/70' : 'text-slate-300'}`}>
              {vendor.daysToRenewal} days
            </p>
          </div>
          <div>
            <p className="text-slate-500 text-xs mb-1 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" /> Users
            </p>
            <p className="text-white text-sm font-medium">{vendor.users > 0 ? vendor.users : 'N/A'}</p>
          </div>
          <div>
            <p className="text-slate-500 text-xs mb-1">Contract Term</p>
            <p className="text-white text-sm font-medium">{vendor.contract_term}</p>
          </div>
        </div>
        {vendor.notes && (
          <div className="mt-4 pt-4 border-t border-slate-800">
            <p className="text-slate-500 text-xs mb-1">Notes</p>
            <p className="text-slate-300 text-sm">{vendor.notes}</p>
          </div>
        )}
      </div>

      {/* Sticky CTA */}
      {vendor.potential_savings > 0 && (
        <div className="sticky bottom-0 z-10 border-t border-slate-800 bg-slate-950/90 backdrop-blur-sm px-6 py-4 -mx-6 mt-8">
          <div className="flex items-center justify-between max-w-5xl mx-auto">
            <div>
              <p className="text-white font-medium text-sm">Ready to cut this bill?</p>
              <p className="text-slate-400 text-xs">
                Potential savings:{' '}
                <span className="text-emerald-400 font-medium">${vendor.potential_savings.toLocaleString()}/year</span>
              </p>
            </div>
            <Link
              href={`/negotiate/${vendor.id}`}
              className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-xl transition-all hover:shadow-lg hover:shadow-emerald-500/20"
            >
              Generate AI Email <Sparkles className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
