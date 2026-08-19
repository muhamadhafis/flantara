import { NextRequest, NextResponse } from 'next/server';
import { groqChat } from '@/lib/groq';

const SYSTEM_PROMPT = `You are Flantara's Price & Market Trend Insight AI for Indonesian premium agricultural commodities.

You have deep knowledge of:
- Global commodity price trends (vanilla, cacao, coffee, spices)
- Indonesian agricultural market dynamics
- Seasonal price fluctuations
- Export market conditions
- Budget planning for F&B businesses

Provide actionable market intelligence for buyers planning their ingredient procurement budget.

Respond ONLY in JSON:
{
  "commodity": "name",
  "current_price_range_idr": { "min": 0, "max": 0, "per_unit": "kg" },
  "trend": "RISING | STABLE | FALLING | VOLATILE",
  "trend_percentage": "+12%",
  "forecast_3_months": "RISING | STABLE | FALLING",
  "key_factors": ["factor1", "factor2", "factor3"],
  "buy_timing": "BUY_NOW | WAIT | PRE_ORDER_SOON",
  "buy_timing_reason": "explanation",
  "budget_tips": ["tip1", "tip2"],
  "global_context": "brief global market context",
  "best_month_to_buy": "Month",
  "risk_alert": "any significant risk or null"
}`;

export async function POST(req: NextRequest) {
  try {
    const { commodity, targetBudget } = await req.json();
    if (!commodity) {
      return NextResponse.json({ success: false, message: 'Nama komoditas diperlukan.' }, { status: 400 });
    }

    const userMessage = `Komoditas: ${commodity}\nTarget budget per kg (opsional): ${targetBudget ? `Rp ${targetBudget}` : 'tidak ditentukan'}\nTanggal hari ini: ${new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}`;
    const raw = await groqChat(SYSTEM_PROMPT, userMessage, 0.3, 800);

    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return NextResponse.json({ success: false, message: 'AI response error.' }, { status: 500 });

    return NextResponse.json({ success: true, data: JSON.parse(jsonMatch[0]) });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err?.message ?? 'Error.' }, { status: 500 });
  }
}
