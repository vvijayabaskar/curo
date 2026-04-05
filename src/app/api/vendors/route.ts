import { NextRequest, NextResponse } from 'next/server';
import { mockVendors, mockNegotiations, benchmarkData } from '@/lib/mock-data';

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const category = searchParams.get('category');
  const search = searchParams.get('search');
  const sortBy = searchParams.get('sortBy') || 'spend';

  let vendors = mockVendors.map(v => {
    const benchmark = benchmarkData.find(b => b.vendor_name === v.vendor_name);
    const negotiation = mockNegotiations.find(n => n.vendor_id === v.id);

    let status: string;
    if (negotiation?.status === 'won') status = 'Saved';
    else if (negotiation?.status === 'sent') status = 'Negotiating';
    else if (v.potential_savings > 0) status = 'At Risk';
    else status = 'Optimal';

    return {
      ...v,
      benchmark,
      negotiation,
      status,
    };
  });

  if (category) {
    vendors = vendors.filter(v => v.category === category);
  }

  if (search) {
    const s = search.toLowerCase();
    vendors = vendors.filter(v => v.vendor_name.toLowerCase().includes(s));
  }

  vendors.sort((a, b) => {
    switch (sortBy) {
      case 'savings':
        return b.potential_savings - a.potential_savings;
      case 'renewal':
        if (!a.renewal_date) return 1;
        if (!b.renewal_date) return -1;
        return new Date(a.renewal_date).getTime() - new Date(b.renewal_date).getTime();
      default:
        return b.annual_spend - a.annual_spend;
    }
  });

  return NextResponse.json({ vendors });
}
