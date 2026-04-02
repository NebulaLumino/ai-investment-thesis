import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

function getClient() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY environment variable is not set");
  }
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: "https://api.deepseek.com/v1",
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { ticker, style, horizon, metrics } = body;

    const prompt = `You are a senior equity research analyst. Generate a comprehensive investment thesis and stock analysis report for the following company:

**Company:** ${ticker}
**Investment Style:** ${style}
**Time Horizon:** ${horizon}
**Key Metrics / Notes:** ${metrics || "None provided"}

Please provide a detailed report with the following sections:

1. **Executive Summary** — 2-3 sentence overview of the investment opportunity
2. **Bull Case** — Key reasons to be optimistic (3-5 points)
3. **Bear Case** — Key risks and concerns (3-5 points)
4. **SWOT Analysis** — Strengths, Weaknesses, Opportunities, Threats
5. **Valuation Summary** — DCF highlights, comparable valuations, key assumptions
6. **Risk Factors** — Enumerate the top risks (market, financial, operational, regulatory)
7. **Investment Recommendation** — BUY / HOLD / SELL with a 1-paragraph rationale
8. **Key Metrics to Monitor** — 5-7 KPIs to watch going forward

Format this as a professional equity research report. Use markdown. Be thorough and specific.`;

    const client = getClient();
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 3000,
    });

    const result = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
