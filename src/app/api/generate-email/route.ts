import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

const STRATEGY_PROMPTS: Record<string, string> = {
  competitive:
    'Lead with market benchmarks and competitor pricing data. Mention specific alternatives being evaluated. Emphasize switching costs are manageable and the decision will be made quickly.',
  loyalty:
    'Emphasize the long-term partnership and willingness to expand usage in exchange for better rates. Mention potential for multi-year commitment if pricing improves.',
  budget:
    'Frame the request around organizational budget constraints and cost optimization mandates from leadership. Position the vendor as a valued partner whose help is needed to meet targets.',
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      vendor_name,
      annual_spend,
      potential_savings,
      category,
      benchmark_price,
      strategy = 'competitive',
    } = body;

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'ANTHROPIC_API_KEY is not set' },
        { status: 500 }
      );
    }

    const client = new Anthropic({ apiKey });

    const targetPrice = benchmark_price;
    const savingsPercent = Math.round((potential_savings / annual_spend) * 100);
    const strategyGuidance = STRATEGY_PROMPTS[strategy] || STRATEGY_PROMPTS.competitive;

    const systemPrompt = `You are an expert B2B SaaS procurement negotiator writing on behalf of a mid-market company. Generate a professional negotiation email to ${vendor_name}.

Current situation:
- Category: ${category}
- Annual spend: $${annual_spend.toLocaleString()}
- Market benchmark: $${targetPrice.toLocaleString()}/year
- Potential savings: $${potential_savings.toLocaleString()}/year (${savingsPercent}%)

Strategy: ${strategyGuidance}

Write a firm but respectful email. Include: a specific savings ask, data-driven justification, and a clear call to action. Tone: professional, direct, not aggressive. Format as a real email body (no Subject line header) with greeting, 3-4 paragraphs, and professional close. Sign off as "Best regards" with no name — the user will add their own.`;

    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: systemPrompt,
      messages: [{ role: 'user', content: 'Generate the negotiation email now.' }],
    });

    const emailContent =
      message.content[0].type === 'text' ? message.content[0].text : '';

    return NextResponse.json({ email: emailContent });
  } catch (error) {
    console.error('Error generating email:', error);
    return NextResponse.json(
      { error: 'Failed to generate email' },
      { status: 500 }
    );
  }
}
