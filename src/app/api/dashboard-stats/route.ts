import { NextResponse } from 'next/server';
import { mockVendors, mockNegotiations } from '@/lib/mock-data';

export async function GET() {
  const totalVendors = mockVendors.length;
  const overpayingVendors = mockVendors.filter(v => v.potential_savings > 0).length;
  const totalIdentifiedSavings = mockVendors.reduce((sum, v) => sum + v.potential_savings, 0);

  const wonNegotiations = mockNegotiations.filter(n => n.status === 'won');
  const totalCapturedSavings = wonNegotiations.reduce((sum, n) => sum + (n.savings_achieved || 0), 0);

  const now = new Date();
  const in60Days = new Date(now.getTime() + 60 * 24 * 60 * 60 * 1000);
  const urgentRenewals = mockVendors.filter(v => {
    if (!v.renewal_date) return false;
    const d = new Date(v.renewal_date);
    return d >= now && d <= in60Days;
  }).length;

  return NextResponse.json({
    totalVendors,
    overpayingVendors,
    totalIdentifiedSavings,
    totalCapturedSavings,
    urgentRenewals,
  });
}
