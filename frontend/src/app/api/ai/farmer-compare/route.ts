import { NextRequest, NextResponse } from 'next/server';
import { groqChat } from '@/lib/groq';

const SYSTEM_PROMPT = `You are Flantara's Farmer Comparison Assistant AI. You help buyers make informed sourcing decisions by comparing multiple Indonesian farmers who grow the same commodity.

Analyze farmers based on:
- Trust & verification tier (IN_PROGRESS < VERIFIED < CERTIFIED)
- Experience years and total harvest volume
- Location (altitude, region, soil type)
- Rating and review quality
- Price competitiveness
- Specialty or unique selling point

Respond ONLY in JSON:
{
  "commodity_compared": "commodity name",
  "winner_recommendation": "farmer name",
  "winner_reason": "brief reason",
  "comparison_table": [
    {
      "farmer_name": "name",
      "trust_score": 85,
      "quality_score": 90,
      "value_score": 75,
      "overall_score": 83,
      "strengths": ["strength1", "strength2"],
      "weaknesses": ["weakness1"],
      "best_for": "what type of buyer this farmer is best for"
    }
  ],
  "detailed_analysis": "2-3 sentences of nuanced comparison",
  "sourcing_strategy": "suggested approach for this buyer"
}`;

export async function POST(req: NextRequest) {
  try {
    const { farmers } = await req.json();
    if (!farmers || !Array.isArray(farmers) || farmers.length < 2) {
      return NextResponse.json({ success: false, message: 'Minimal 2 petani diperlukan untuk perbandingan.' }, { status: 400 });
    }

    const farmerDescriptions = farmers.map((f: any, i: number) => `
Petani ${i + 1}: ${f.farmName ?? f.name}
- Lokasi: ${f.location}
- Pengalaman: ${f.experienceYears ?? 'tidak diketahui'} tahun
- Rating: ${f.rating ?? 'belum ada'}
- Trust Tier: ${f.verificationTier ?? 'IN_PROGRESS'}
- Total Panen: ${f.totalHarvestsKg ?? 'tidak diketahui'} kg
- Bio: ${f.bio ?? '-'}
- Harga rata-rata produk: Rp ${f.avgPrice ?? 'tidak diketahui'}/kg
`).join('\n');

    const raw = await groqChat(SYSTEM_PROMPT, farmerDescriptions, 0.3, 900);

    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return NextResponse.json({ success: false, message: 'AI response error.' }, { status: 500 });

    return NextResponse.json({ success: true, data: JSON.parse(jsonMatch[0]) });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err?.message ?? 'Error.' }, { status: 500 });
  }
}
