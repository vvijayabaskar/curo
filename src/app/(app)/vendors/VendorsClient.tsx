'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search, ChevronDown, ChevronUp } from 'lucide-react';
import { vendors, type Vendor, type VendorStatus } from '@/lib/mockData';

type SortKey = 'vendor_name' | 'annual_spend' | 'potential_savings' | 'daysToRenewal';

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
    <span className={`text-[10px] font-semibold border px-2 py-0.5 rounded-full ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}

export default function VendorsClient() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<VendorStatus | 'all'>('all');
  const [sortKey, setSortKey] = useState<SortKey>('potential_savings');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const allVendors: Vendor[] = [...vendors];
  // Pad to 35 with some duplicated/synthetic entries
  while (allVendors.length < 35) {
    const base = allVendors[allVendors.length % vendors.length];
    allVendors.push({
      ...base,
      id: `synthetic-${allVendors.length}`,
      vendor_name: `${base.vendor_name} (${allVendors.length})`,
    });
  }

  const filteredVendors = allVendors
    .filter((v) => {
      const matchesSearch = v.vendor_name.toLowerCase().includes(search.toLowerCase()) ||
        v.category.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === 'all' || v.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      const dir = sortDir === 'asc' ? 1 : -1;
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return aVal.localeCompare(bVal) * dir;
      }
      return ((aVal as number) - (bVal as number)) * dir;
    });

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ChevronDown className="w-3 h-3 text-slate-600" />;
    return sortDir === 'asc'
      ? <ChevronUp className="w-3 h-3 text-emerald-400" />
      : <ChevronDown className="w-3 h-3 text-emerald-400" />;
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8 animate-fade-in-up">
        <p className="text-slate-500 text-xs font-medium uppercase tracking-widest mb-1">Vendor Management</p>
        <h1 className="text-3xl font-bold text-white tracking-tight">Your SaaS Stack</h1>
        <p className="text-slate-400 mt-1">
          18 of 35 vendors are overpaying —{' '}
          <span className="text-red-400 font-medium">$347,200 in recoverable spend</span>
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-4 animate-fade-in-up animation-delay-100">
          <p className="text-slate-400 text-xs uppercase tracking-wide mb-1">Total Annual Spend</p>
          <p className="text-2xl font-bold text-white">$2.1M</p>
        </div>
        <div className="rounded-xl bg-slate-900 border border-slate-800 border-t-2 border-t-red-500/50 p-4 animate-fade-in-up animation-delay-200">
          <p className="text-slate-400 text-xs uppercase tracking-wide mb-1">Identified Overspend</p>
          <p className="text-2xl font-bold text-red-400">$347,200</p>
        </div>
        <div className="rounded-xl bg-slate-900 border border-slate-800 border-t-2 border-t-amber-500/50 p-4 animate-fade-in-up animation-delay-300">
          <p className="text-slate-400 text-xs uppercase tracking-wide mb-1">Urgent Renewals</p>
          <p className="text-2xl font-bold text-amber-400">6 vendors</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4 animate-fade-in-up animation-delay-200">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search vendors..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50"
          />
        </div>
        <div className="flex gap-2">
          {(['all', 'overpaying', 'negotiating', 'reviewing', 'optimized'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-2 rounded-lg text-xs font-medium capitalize transition-colors ${
                statusFilter === s
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-slate-900 text-slate-400 border border-slate-700 hover:text-slate-200'
              }`}
            >
              {s === 'all' ? 'All' : s}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3 mb-6">
        {filteredVendors.map((v) => (
          <div key={v.id} className="rounded-xl bg-slate-900 border border-slate-800 p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-medium text-white text-sm">{v.vendor_name}</p>
                <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full mt-1 inline-block">{v.category}</span>
              </div>
              <StatusBadge status={v.status} />
            </div>
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div>
                <p className="text-slate-500 text-[10px]">Annual Spend</p>
                <p className="text-white text-sm font-medium">${v.annual_spend.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-slate-500 text-[10px]">Potential Savings</p>
                <p className="text-red-400 text-sm font-medium">${v.potential_savings.toLocaleString()}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Link href={`/vendors/${v.id}`} className="flex-1 text-center text-xs border border-slate-700 rounded-lg py-2 text-slate-300 hover:text-white hover:border-slate-600 transition-colors">
                Details
              </Link>
              <Link href={`/negotiate/${v.id}`} className="flex-1 text-center text-xs bg-emerald-600 rounded-lg py-2 text-white font-medium hover:bg-emerald-500 transition-colors">
                Negotiate →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block rounded-xl bg-slate-900 border border-slate-800 overflow-hidden animate-fade-in-up animation-delay-300">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800">
                <th
                  className="text-left px-6 py-3 text-slate-500 text-xs font-medium uppercase tracking-wide cursor-pointer hover:text-slate-300"
                  onClick={() => handleSort('vendor_name')}
                >
                  <div className="flex items-center gap-1">
                    Vendor <SortIcon col="vendor_name" />
                  </div>
                </th>
                <th className="text-left px-6 py-3 text-slate-500 text-xs font-medium uppercase tracking-wide">Category</th>
                <th
                  className="text-right px-6 py-3 text-slate-500 text-xs font-medium uppercase tracking-wide cursor-pointer hover:text-slate-300"
                  onClick={() => handleSort('annual_spend')}
                >
                  <div className="flex items-center justify-end gap-1">
                    Annual Spend <SortIcon col="annual_spend" />
                  </div>
                </th>
                <th
                  className="text-right px-6 py-3 text-slate-500 text-xs font-medium uppercase tracking-wide cursor-pointer hover:text-slate-300"
                  onClick={() => handleSort('potential_savings')}
                >
                  <div className="flex items-center justify-end gap-1">
                    Potential Savings <SortIcon col="potential_savings" />
                  </div>
                </th>
                <th
                  className="text-left px-6 py-3 text-slate-500 text-xs font-medium uppercase tracking-wide cursor-pointer hover:text-slate-300"
                  onClick={() => handleSort('daysToRenewal')}
                >
                  <div className="flex items-center gap-1">
                    Renewal <SortIcon col="daysToRenewal" />
                  </div>
                </th>
                <th className="text-left px-6 py-3 text-slate-500 text-xs font-medium uppercase tracking-wide">Status</th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody>
              {filteredVendors.map((vendor) => (
                <tr key={vendor.id} className="border-b border-slate-800/50 hover:bg-slate-800/40 transition-colors cursor-pointer">
                  <td className="px-6 py-4">
                    <p className="text-white font-medium">{vendor.vendor_name}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[11px] bg-slate-800 text-slate-400 px-2 py-1 rounded-full">{vendor.category}</span>
                  </td>
                  <td className="px-6 py-4 text-right text-slate-300">${vendor.annual_spend.toLocaleString()}</td>
                  <td className="px-6 py-4 text-right">
                    {vendor.potential_savings > 0 ? (
                      <>
                        <span className="text-red-400 font-semibold">${vendor.potential_savings.toLocaleString()}</span>
                        {vendor.potential_savings / vendor.annual_spend > 0.15 && (
                          <span className="ml-1 text-orange-400">🔥</span>
                        )}
                      </>
                    ) : (
                      <span className="text-slate-600">—</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs ${vendor.daysToRenewal <= 30 ? 'text-amber-400 font-medium' : 'text-slate-400'}`}>
                      {vendor.daysToRenewal}d
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={vendor.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <Link href={`/vendors/${vendor.id}`} className="text-xs text-slate-400 hover:text-white transition-colors">
                        Details
                      </Link>
                      {vendor.potential_savings > 0 && (
                        <Link href={`/negotiate/${vendor.id}`} className="text-xs font-medium text-emerald-400 hover:text-emerald-300 flex items-center gap-0.5 transition-colors">
                          Negotiate →
                        </Link>
                      )}
                    </div>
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
