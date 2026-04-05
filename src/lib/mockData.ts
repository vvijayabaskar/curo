import { mockVendors, mockNegotiations, benchmarkData } from './mock-data';

export type VendorStatus = 'overpaying' | 'optimized' | 'negotiating' | 'reviewing';

export interface Vendor {
  id: string;
  vendor_name: string;
  category: string;
  annual_spend: number;
  benchmark_price: number;
  potential_savings: number;
  status: VendorStatus;
  renewal_date: string;
  daysToRenewal: number;
  users: number;
  contract_term: string;
  notes?: string;
  spend_history: { month: string; amount: number }[];
  negotiation_tips?: string;
}

function getDaysToRenewal(dateStr: string | null): number {
  if (!dateStr) return 999;
  const now = new Date('2026-04-03');
  const renewal = new Date(dateStr);
  return Math.max(0, Math.ceil((renewal.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
}

function getStatus(vendor: typeof mockVendors[0]): VendorStatus {
  const neg = mockNegotiations.find(n => n.vendor_id === vendor.id);
  if (neg?.status === 'won') return 'optimized';
  if (neg?.status === 'sent') return 'negotiating';
  if (neg?.status === 'pending') return 'reviewing';
  if (vendor.potential_savings > 0) return 'overpaying';
  return 'optimized';
}

function generateSpendHistory(annualSpend: number): { month: string; amount: number }[] {
  const months = ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'];
  const monthly = annualSpend / 12;
  return months.map(month => ({
    month,
    amount: Math.round(monthly + (monthly * 0.05 * (Math.random() - 0.5) * 2)),
  }));
}

// Approximate seat counts by category
function estimateUsers(vendor: typeof mockVendors[0]): number {
  const benchmark = benchmarkData.find(b => b.vendor_name === vendor.vendor_name);
  if (!benchmark || benchmark.avg_price_per_seat === 0) return 0;
  return Math.round(vendor.annual_spend / benchmark.avg_price_per_seat);
}

export const vendors: Vendor[] = mockVendors.map(v => {
  const benchmark = benchmarkData.find(b => b.vendor_name === v.vendor_name);
  return {
    id: v.id,
    vendor_name: v.vendor_name,
    category: v.category,
    annual_spend: v.annual_spend,
    benchmark_price: v.benchmark_price,
    potential_savings: v.potential_savings,
    status: getStatus(v),
    renewal_date: v.renewal_date ?? '2027-01-01',
    daysToRenewal: getDaysToRenewal(v.renewal_date),
    users: estimateUsers(v),
    contract_term: '12 months',
    notes: benchmark?.negotiation_tips,
    spend_history: generateSpendHistory(v.annual_spend),
    negotiation_tips: benchmark?.negotiation_tips,
  };
});

export const urgentVendors = vendors
  .filter(v => v.daysToRenewal <= 60 && v.potential_savings > 0)
  .sort((a, b) => a.daysToRenewal - b.daysToRenewal);

// Aggregate monthly spend by category
const categories = [...new Set(vendors.map(v => v.category))];
const months = ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'];

export const monthlySpendData = months.map(month => {
  const row: Record<string, string | number> = { month };
  const topCategories = ['CRM', 'Marketing', 'Engineering', 'HR', 'Communication'];
  topCategories.forEach(cat => {
    row[cat] = vendors
      .filter(v => v.category === cat)
      .reduce((sum, v) => {
        const entry = v.spend_history.find(s => s.month === month);
        return sum + (entry?.amount ?? 0);
      }, 0);
  });
  // Everything else as "Other"
  row['Other'] = vendors
    .filter(v => !topCategories.includes(v.category))
    .reduce((sum, v) => {
      const entry = v.spend_history.find(s => s.month === month);
      return sum + (entry?.amount ?? 0);
    }, 0);
  return row;
});

// Category spend for pie chart
const categoryTotals: Record<string, number> = {};
vendors.forEach(v => {
  categoryTotals[v.category] = (categoryTotals[v.category] || 0) + v.annual_spend;
});

const CATEGORY_COLORS: Record<string, string> = {
  CRM: '#8b5cf6',
  Marketing: '#3b82f6',
  Engineering: '#10b981',
  Communication: '#f59e0b',
  Support: '#ef4444',
  HR: '#ec4899',
  Productivity: '#06b6d4',
  Design: '#a855f7',
  Monitoring: '#14b8a6',
  Data: '#f97316',
};

export const categorySpendData = Object.entries(categoryTotals)
  .map(([name, value]) => ({
    name,
    value: Math.round(value),
    fill: CATEGORY_COLORS[name] || '#64748b',
  }))
  .sort((a, b) => b.value - a.value);

export const savingsHistory = [
  { month: 'Nov', captured: 0, identified: 280000 },
  { month: 'Dec', captured: 4000, identified: 300000 },
  { month: 'Jan', captured: 8000, identified: 315000 },
  { month: 'Feb', captured: 10000, identified: 328000 },
  { month: 'Mar', captured: 12000, identified: 340000 },
  { month: 'Apr', captured: 14000, identified: 347200 },
];

export const negotiationHistory = [
  { id: 'n1', vendor_name: 'Zendesk', date: '2026-01-20', savings_captured: 14000, status: 'completed' as const },
  { id: 'n2', vendor_name: 'Salesforce', date: '2026-03-15', savings_captured: 0, status: 'in_progress' as const },
  { id: 'n3', vendor_name: 'Intercom', date: '2026-02-10', savings_captured: 0, status: 'in_progress' as const },
];

// Summary stats
export const totalIdentifiedSavings = vendors.reduce((sum, v) => sum + v.potential_savings, 0);
export const totalCapturedSavings = mockNegotiations
  .filter(n => n.status === 'won')
  .reduce((sum, n) => sum + (n.savings_achieved || 0), 0);
export const overpayingCount = vendors.filter(v => v.potential_savings > 0).length;
export const totalVendorCount = vendors.length;
