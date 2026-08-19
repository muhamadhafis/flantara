import { NextRequest, NextResponse } from 'next/server';
import { groqChat } from '@/lib/groq';

const SYSTEM_PROMPT = `You are Flantara's Seasonal Availability & Pre-Order Planner AI for Indonesian premium agricultural commodities.

You have expert knowledge of Indonesian agricultural harvest calendars, including:
- Cacao (harvest: Oct-Dec, Apr-Jun)
- Vanilla (harvest: Aug-Nov)
- Arabica Coffee (harvest: Apr-Sep depending on region)
- Cinnamon (year-round, peak Apr-Jun)
- Cloves (harvest: Aug-Oct)
- Nutmeg (harvest: Jun-Aug)
- Tropical Fruits: Mangosteen (Apr-Sep), Durian (Nov-Feb), Rambutan (Nov-Feb)
- Chili: varies by altitude and irrigation

Given a commodity name and target procurement date, provide a detailed seasonal planning report.

Respond ONLY in JSON:
{
  "commodity": "name",
  "target_date": "date",
  "current_season": "HARVEST | PRE_HARVEST | OFF_SEASON | YEAR_ROUND",
  "harvest_windows": [
    { "period": "Month - Month", "quality": "PEAK | GOOD | FAIR", "note": "..." }
  ],
  "recommendation": "...",
  "pre_order_deadline": "date or null",
  "alert": { "type": "WARNING | INFO | SUCCESS", "message": "..." },
  "best_regions": ["region1", "region2"],
  "risk_factors": ["...", "..."]
}`;

export async function POST(req: NextRequest) {
  try {
    const { commodity, targetDate } = await req.json();
    if (!commodity) {
      return NextResponse.json({ success: false, message: 'Nama komoditas diperlukan.' }, { status: 400 });
    }

    const userMessage = `Komoditas: ${commodity}\nTarget tanggal procurement: ${targetDate ?? 'dalam 3 bulan ke depan'}`;
    const raw = await groqChat(SYSTEM_PROMPT, userMessage, 0.2, 800);

    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return NextResponse.json({ success: false, message: 'AI response error.' }, { status: 500 });

    return NextResponse.json({ success: true, data: JSON.parse(jsonMatch[0]) });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err?.message ?? 'Error.' }, { status: 500 });
  }
}
