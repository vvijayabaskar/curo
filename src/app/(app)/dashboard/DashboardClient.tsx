'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  TrendingDown,
  Clock,
  DollarSign,
} from 'lucide-react';
import {
  vendors,
  urgentVendors,
  monthlySpendData,
  categorySpendData,
  totalIdentifiedSavings,
  totalCapturedSavings,
  overpayingCount,
  totalVendorCount,
} from '@/lib/mockData';
import SpendCharts from './SpendCharts';

export default function DashboardClient() {
  const urgentIn28 = urgentVendors.filter(v => v.daysToRenewal <= 28);

  const statCards = [
    { title: 'Total Vendors', value: String(totalVendorCount), icon: Building2, color: 'text-slate-300', border: 'border-t-slate-600' },
    { title: 'Overpaying', value: String(overpayingCount), sub: 'vendors', icon: TrendingDown, color: 'text-red-400', border: 'border-t-red-500/50' },
    { title: 'Urgent Renewals', value: String(urgentVendors.length), sub: 'next 60 days', icon: Clock, color: 'text-amber-400', border: 'border-t-amber-500/50' },
    { title: 'Savings Captured', value: `$${totalCapturedSavings.toLocaleString()}`, sub: 'this year', icon: DollarSign, color: 'text-emerald-400', border: 'border-t-emerald-500/50' },
  ];

  return (
    <div>
      {/* Urgent Alert Banner */}
      {urgentIn28.length > 0 && (
      <div className="mb-6 flex items-center gap-3 rounded-xl border border-amber-700/50 bg-amber-950/30 px-4 py-3 text-sm animate-fade-in">
        <span className="flex h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
        <span className="text-amber-200 font-medium">{urgentIn28.length} contract{urgentIn28.length !== 1 ? 's' : ''} auto-renew within 28 days</span>
        <span className="text-amber-400/70 mx-1">·</span>
        <span className="text-amber-400/80">Act now to negotiate better terms before the window closes.</span>
        <Link href="/vendors" className="ml-auto text-amber-400 hover:text-amber-300 font-medium flex items-center gap-1 whitespace-nowrap">
          View Renewals <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
      )}

      {/* Page Header */}
      <div className="mb-8 flex items-start justify-between animate-fade-in-up">
        <div>
          <p className="text-slate-500 text-xs font-medium uppercase tracking-widest mb-1">Dashboard</p>
          <h1 className="text-3xl font-bold text-white tracking-tight">Meridian Agency</h1>
          <p className="text-emerald-400 mt-1 font-medium">${totalIdentifiedSavings.toLocaleString()} in savings identified and waiting</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Last synced today at 9:41am
        </div>
      </div>

      {/* Hero Savings Card */}
      <div className="mb-6 relative overflow-hidden rounded-2xl border border-emerald-700/40 bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 p-8 emerald-glow animate-fade-in-up animation-delay-100">
        <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -bottom-8 left-1/3 h-32 w-32 rounded-full bg-emerald-400/5 blur-2xl" />

        <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div>
            <p className="text-emerald-400/80 text-sm font-medium uppercase tracking-widest mb-3">Total Savings Identified</p>
            <div className="text-6xl font-bold text-white tracking-tight animate-count-up">
              ${totalIdentifiedSavings.toLocaleString()}<span className="text-emerald-400 text-2xl font-medium">/yr</span>
            </div>
            <p className="text-slate-400 text-sm mt-2">Across {totalVendorCount} vendors · Based on 2,400+ SaaS contract benchmarks</p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-4 lg:min-w-[200px]">
            {[
              { label: 'Captured so far', value: `$${totalCapturedSavings.toLocaleString()}`, color: 'text-emerald-400' },
              { label: 'Negotiations active', value: String(vendors.filter(v => v.status === 'negotiating').length), color: 'text-blue-400' },
              { label: 'Potential ROI', value: totalCapturedSavings > 0 ? `${Math.round(totalCapturedSavings / 5000)}×` : '—', color: 'text-purple-400' },
            ].map((stat, i) => (
              <div key={i} className="flex items-center justify-between lg:flex-col lg:items-start gap-1 rounded-xl bg-white/5 px-4 py-3 backdrop-blur-sm">
                <span className="text-slate-400 text-xs">{stat.label}</span>
                <span className={`text-lg font-bold ${stat.color}`}>{stat.value}</span>
              </div>
            ))}
          </div>

          <Link href="/vendors" className="flex items-center gap-2 self-start lg:self-center px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-semibold text-sm transition-all hover:shadow-lg hover:shadow-emerald-500/25 whitespace-nowrap">
            See Top Overpays <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat, i) => (
          <div
            key={stat.title}
            className={`card-hover rounded-xl bg-slate-900 border border-slate-800 border-t-2 ${stat.border} p-5 animate-fade-in-up animation-delay-${(i + 2) * 100}`}
          >
            <div className="flex items-start justify-between mb-3">
              <p className="text-slate-400 text-xs font-medium uppercase tracking-wide">{stat.title}</p>
              <stat.icon className={`w-4 h-4 ${stat.color} opacity-60`} />
            </div>
            <p className={`text-3xl font-bold tracking-tight ${stat.color}`}>{stat.value}</p>
            {stat.sub && <p className="text-slate-500 text-xs mt-1">{stat.sub}</p>}
          </div>
        ))}
      </div>

      {/* Charts */}
      <SpendCharts monthlyData={monthlySpendData} categoryData={categorySpendData} />

      {/* Urgent Renewals */}
      <div className="mb-8 animate-fade-in-up animation-delay-400">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-white font-semibold flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-400" />
              Act Before These Auto-Renew
            </h2>
            <p className="text-slate-500 text-xs mt-0.5">Negotiate now while you still have leverage</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {urgentVendors.slice(0, 3).map((v, i) => (
            <div key={i} className="card-hover rounded-xl border border-amber-700/30 bg-amber-950/10 p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-white font-medium text-sm">{v.vendor_name}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{v.category}</p>
                </div>
                <span className="text-[10px] font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-full">
                  {v.daysToRenewal}d left
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500">Overpaying by</p>
                  <p className="text-red-400 font-bold text-base">${v.potential_savings.toLocaleString()}</p>
                </div>
                <Link href={`/negotiate/${v.id}`} className="text-xs font-medium text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition-colors">
                  Negotiate <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Vendor Table */}
      <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden animate-fade-in-up animation-delay-500">
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800">
          <div>
            <h2 className="text-white font-semibold">Where Your Money Is Going</h2>
            <p className="text-slate-500 text-xs mt-0.5">Sorted by overpayment opportunity</p>
          </div>
          <Link href="/vendors" className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-medium">
            View all {totalVendorCount} vendors <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="text-left px-6 py-3 text-slate-500 text-xs font-medium uppercase tracking-wide">Vendor</th>
                <th className="text-left px-6 py-3 text-slate-500 text-xs font-medium uppercase tracking-wide">Category</th>
                <th className="text-right px-6 py-3 text-slate-500 text-xs font-medium uppercase tracking-wide">Annual Spend</th>
                <th className="text-right px-6 py-3 text-slate-500 text-xs font-medium uppercase tracking-wide">Potential Savings</th>
                <th className="text-left px-6 py-3 text-slate-500 text-xs font-medium uppercase tracking-wide">Status</th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody>
              {vendors
                .filter((v) => v.potential_savings > 0)
                .sort((a, b) => b.potential_savings - a.potential_savings)
                .slice(0, 10)
                .map((vendor) => (
                  <tr key={vendor.id} className="border-b border-slate-800/50 hover:bg-slate-800/40 transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-white font-medium">{vendor.vendor_name}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-[11px] bg-slate-800 text-slate-400 px-2 py-1 rounded-full">{vendor.category}</span>
                    </td>
                    <td className="px-6 py-4 text-right text-slate-300">${vendor.annual_spend.toLocaleString()}</td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-red-400 font-semibold">${vendor.potential_savings.toLocaleString()}</span>
                      {vendor.potential_savings / vendor.annual_spend > 0.15 && (
                        <span className="ml-1 text-orange-400">🔥</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={vendor.status} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={`/negotiate/${vendor.id}`}
                        className="text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors whitespace-nowrap"
                      >
                        Negotiate →
                      </Link>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    overpaying: 'bg-red-500/15 text-red-400 border-red-500/30',
    optimized: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    negotiating: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
    reviewing: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  };
  const labels: Record<string, string> = {
    overpaying: 'Overpaying',
    optimized: 'Optimized',
    negotiating: 'Negotiating',
    reviewing: 'Reviewing',
  };
  return (
    <span className={`text-[10px] font-semibold border px-2 py-0.5 rounded-full ${styles[status] ?? styles.reviewing}`}>
      {labels[status] ?? status}
    </span>
  );
}
