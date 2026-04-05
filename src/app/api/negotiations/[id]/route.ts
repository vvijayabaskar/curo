import { NextRequest, NextResponse } from 'next/server';
import { mockNegotiations } from '@/lib/mock-data';

const negotiationUpdates: Record<string, Record<string, unknown>> = {};

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const negotiation = mockNegotiations.find(n => n.id === id);

  if (!negotiation) {
    return NextResponse.json({ error: 'Negotiation not found' }, { status: 404 });
  }

  const updated = { ...negotiation, ...negotiationUpdates[id] };
  return NextResponse.json(updated);
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();
  const negotiation = mockNegotiations.find(n => n.id === id);

  if (!negotiation) {
    return NextResponse.json({ error: 'Negotiation not found' }, { status: 404 });
  }

  const validStatuses = ['pending', 'sent', 'won', 'lost'];
  if (body.status && !validStatuses.includes(body.status)) {
    return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
  }

  negotiationUpdates[id] = {
    ...negotiationUpdates[id],
    ...body,
  };

  const updated = { ...negotiation, ...negotiationUpdates[id] };
  return NextResponse.json(updated);
}
