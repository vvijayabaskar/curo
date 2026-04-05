import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { vendorName, contractClauses } = await req.json();

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'ANTHROPIC_API_KEY is not set' },
        { status: 500 }
      );
    }

    const client = new Anthropic({ apiKey });

    const clauseText = contractClauses
      .map((c: { section: string; text: string }) => `[${c.section}]\n${c.text}`)
      .join('\n\n');

    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 2048,
      system: `You are an expert contract analyst specializing in SaaS vendor agreements. Analyze the following contract clauses for ${vendorName} and identify risks, hidden costs, and unfavorable terms.

Return a JSON array of findings. Each finding must have:
- title: short name of the issue (e.g. "Auto-Renewal Trap")
- severity: "critical" | "warning" | "info"
- clause: which section it's from (e.g. "Term & Renewal")
- excerpt: a short quote from the clause (max 80 chars)
- risk: explain the financial or operational risk (1-2 sentences)
- recommendation: what action to take (1 sentence)

Return ONLY the JSON array, no markdown fences or extra text.`,
      messages: [
        {
          role: 'user',
          content: `Analyze these contract clauses:\n\n${clauseText}`,
        },
      ],
    });

    const responseText =
      message.content[0].type === 'text' ? message.content[0].text : '[]';

    let findings;
    try {
      findings = JSON.parse(responseText);
    } catch {
      findings = [];
    }

    return NextResponse.json({ findings });
  } catch (error) {
    console.error('Contract analysis error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze contract' },
      { status: 500 }
    );
  }
}
