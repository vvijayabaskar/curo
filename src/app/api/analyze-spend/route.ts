import { NextRequest, NextResponse } from 'next/server';
import { mockVendors, benchmarkData } from '@/lib/mock-data';

export async function POST(req: NextRequest) {
  // TODO: Replace with real Plaid transaction analysis
  // Currently returns mock analysis results
  const body = await req.json();
  const companyId = body.company_id;

  const results = mockVendors
    .filter(v => v.potential_savings > 0)
    .map(v => {
      const benchmark = benchmarkData.find(b => b.vendor_name === v.vendor_name);
      const overpayPercent = ((v.annual_spend - v.benchmark_price) / v.annual_spend) * 100;

      return {
        vendor_name: v.vendor_name,
        category: v.category,
        annual_spend: v.annual_spend,
        benchmark_price: v.benchmark_price,
        potential_savings: v.potential_savings,
        overpay_percent: Math.round(overpayPercent * 10) / 10,
        renewal_date: v.renewal_date,
        negotiation_tips: benchmark?.negotiation_tips || null,
        typical_discount_pct: benchmark?.typical_discount_pct || 0,
      };
    })
    .sort((a, b) => b.potential_savings - a.potential_savings);

  const totalSavings = results.reduce((sum, r) => sum + r.potential_savings, 0);

  return NextResponse.json({
    company_id: companyId,
    total_savings_identified: totalSavings,
    vendors_analyzed: mockVendors.length,
    overpaying_vendors: results.length,
    results,
  });
}
