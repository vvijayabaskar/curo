'use client';

import { useState } from 'react';
import { mockVendors, mockContracts } from '@/lib/mock-data';
import {
  FileText,
  Shield,
  AlertTriangle,
  AlertCircle,
  Info,
  Loader2,
  Search,
  ChevronRight,
} from 'lucide-react';

type Finding = {
  title: string;
  severity: 'critical' | 'warning' | 'info';
  clause: string;
  excerpt: string;
  risk: string;
  recommendation: string;
};

type ScanResult = {
  vendorId: string;
  findings: Finding[];
  scannedAt: Date;
};

const severityConfig = {
  critical: {
    icon: AlertCircle,
    bg: 'bg-red-950/60',
    border: 'border-red-800',
    badge: 'bg-red-800 text-red-200',
    text: 'text-red-400',
  },
  warning: {
    icon: AlertTriangle,
    bg: 'bg-amber-950/40',
    border: 'border-amber-800',
    badge: 'bg-amber-800 text-amber-200',
    text: 'text-amber-400',
  },
  info: {
    icon: Info,
    bg: 'bg-blue-950/40',
    border: 'border-blue-800',
    badge: 'bg-blue-800 text-blue-200',
    text: 'text-blue-400',
  },
};

export default function ContractsClient() {
  const [scanResults, setScanResults] = useState<Record<string, ScanResult>>({});
  const [scanning, setScanning] = useState<string | null>(null);
  const [selectedVendor, setSelectedVendor] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const vendorsWithContracts = mockVendors
    .filter((v) => v.contract_uploaded)
    .map((v) => ({
      ...v,
      contract: mockContracts.find((c) => c.vendor_id === v.id),
    }));

  const totalContracts = vendorsWithContracts.length;
  const scannedCount = Object.keys(scanResults).length;
  const totalFindings = Object.values(scanResults).reduce(
    (sum, r) => sum + r.findings.length,
    0
  );
  const criticalFindings = Object.values(scanResults).reduce(
    (sum, r) => sum + r.findings.filter((f) => f.severity === 'critical').length,
    0
  );

  async function handleScan(vendorId: string) {
    const vendor = vendorsWithContracts.find((v) => v.id === vendorId);
    if (!vendor?.contract) return;

    setScanning(vendorId);
    setError(null);

    try {
      const res = await fetch('/api/analyze-contract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vendorName: vendor.vendor_name,
          contractClauses: vendor.contract.clauses,
        }),
      });

      if (!res.ok) throw new Error('Scan failed');

      const data = await res.json();
      setScanResults((prev) => ({
        ...prev,
        [vendorId]: {
          vendorId,
          findings: data.findings,
          scannedAt: new Date(),
        },
      }));
      setSelectedVendor(vendorId);
    } catch {
      setError('Failed to scan contract. Check that ANTHROPIC_API_KEY is set.');
    } finally {
      setScanning(null);
    }
  }

  const selectedResult = selectedVendor ? scanResults[selectedVendor] : null;
  const selectedVendorData = selectedVendor
    ? vendorsWithContracts.find((v) => v.id === selectedVendor)
    : null;

  return (
    <>
      {/* Header */}
      <div className="mb-8 animate-fade-in-up">
        <p className="text-xs font-semibold tracking-widest text-emerald-400 uppercase mb-1">Contract Scanner</p>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">AI Risk Analysis</h1>
        <p className="text-slate-400">
          Find hidden clauses, auto-renewal traps, and price escalation gotchas.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 animate-fade-in-up animation-delay-100">
        {[
          { label: 'Contracts', value: totalContracts, color: 'text-white' },
          { label: 'Scanned', value: scannedCount, color: 'text-emerald-400' },
          { label: 'Findings', value: totalFindings, color: 'text-amber-400' },
          { label: 'Critical', value: criticalFindings, color: 'text-red-400' },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl bg-slate-900 border border-slate-800 p-4">
            <p className="text-slate-400 text-xs uppercase tracking-wide">{stat.label}</p>
            <p className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 flex items-center gap-3 bg-red-950/60 border border-red-600 rounded-xl px-5 py-4">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
          <p className="text-red-200 text-sm">{error}</p>
        </div>
      )}

      {/* Contract List */}
      <div className="space-y-3 animate-fade-in-up animation-delay-200">
        {vendorsWithContracts.map((vendor) => {
          const result = scanResults[vendor.id];
          const isScanning = scanning === vendor.id;
          const hasContract = !!vendor.contract;
          const criticals = result ? result.findings.filter((f) => f.severity === 'critical').length : 0;
          const warnings = result ? result.findings.filter((f) => f.severity === 'warning').length : 0;

          return (
            <div
              key={vendor.id}
              className="rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors py-4 px-5 flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5 text-slate-400" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <p className="font-semibold text-slate-100 truncate">{vendor.vendor_name}</p>
                  <span className="text-[10px] bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded font-medium">{vendor.category}</span>
                </div>
                <p className="text-sm text-slate-400">
                  ${vendor.annual_spend.toLocaleString()}/yr
                  {vendor.contract && (
                    <span className="ml-2">
                      &middot; {vendor.contract.clauses.length} clauses
                      &middot; {vendor.contract.term_months}mo term
                    </span>
                  )}
                </p>
              </div>

              {/* Result badges */}
              {result && (
                <div className="hidden sm:flex items-center gap-2">
                  {criticals > 0 && (
                    <span className="text-[10px] bg-red-800 text-red-200 px-2 py-0.5 rounded-full font-medium">
                      {criticals} critical
                    </span>
                  )}
                  {warnings > 0 && (
                    <span className="text-[10px] bg-amber-800 text-amber-200 px-2 py-0.5 rounded-full font-medium">
                      {warnings} warning
                    </span>
                  )}
                </div>
              )}

              {/* Action */}
              {result ? (
                <button
                  className="flex items-center gap-1 text-xs font-medium text-slate-300 border border-slate-700 rounded-lg px-3 py-2 hover:bg-slate-800 transition-colors shrink-0"
                  onClick={() => setSelectedVendor(vendor.id)}
                >
                  View Results <ChevronRight className="w-3.5 h-3.5" />
                </button>
              ) : hasContract ? (
                <button
                  className="flex items-center gap-1 text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg px-3 py-2 transition-colors shrink-0 disabled:opacity-50"
                  onClick={() => handleScan(vendor.id)}
                  disabled={isScanning}
                >
                  {isScanning ? (
                    <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Scanning...</>
                  ) : (
                    <><Search className="w-3.5 h-3.5" /> Scan</>
                  )}
                </button>
              ) : (
                <span className="text-[10px] bg-slate-800 text-slate-500 px-2 py-1 rounded">No data</span>
              )}
            </div>
          );
        })}
      </div>

      {/* Results Modal */}
      {selectedResult && selectedVendorData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedVendor(null)} />
          <div className="relative bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto p-6">
            <div className="flex items-center gap-3 mb-1">
              <Shield className="w-5 h-5 text-emerald-400" />
              <h2 className="text-xl font-bold text-white">{selectedVendorData.vendor_name} Contract Analysis</h2>
            </div>
            <p className="text-sm text-slate-400 mb-6">
              {selectedResult.findings.length} findings detected
              &middot; Scanned {selectedResult.scannedAt.toLocaleTimeString()}
            </p>

            <div className="space-y-3">
              {selectedResult.findings.map((finding, idx) => {
                const config = severityConfig[finding.severity];
                const Icon = config.icon;

                return (
                  <div key={idx} className={`rounded-lg border p-4 ${config.bg} ${config.border}`}>
                    <div className="flex items-start gap-3">
                      <Icon className={`w-5 h-5 mt-0.5 shrink-0 ${config.text}`} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <p className="font-semibold text-slate-100">{finding.title}</p>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${config.badge}`}>{finding.severity}</span>
                          <span className="text-xs text-slate-500">{finding.clause}</span>
                        </div>
                        <p className="text-sm text-slate-300 italic mb-2">&ldquo;{finding.excerpt}&rdquo;</p>
                        <p className="text-sm text-slate-300 mb-1">
                          <span className="font-medium text-slate-200">Risk:</span> {finding.risk}
                        </p>
                        <p className="text-sm text-emerald-400">
                          <span className="font-medium">Action:</span> {finding.recommendation}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => setSelectedVendor(null)}
              className="mt-6 w-full py-2.5 text-sm font-medium text-slate-300 border border-slate-700 rounded-lg hover:bg-slate-800 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
