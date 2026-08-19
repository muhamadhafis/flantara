import { NextRequest, NextResponse } from 'next/server';
import { groqChat } from '@/lib/groq';

const SYSTEM_PROMPT = `You are Flantara's Flavor Pairing & Substitute Recommender AI. You are a world-class culinary scientist specializing in Indonesian single-origin ingredients.

When a buyer's primary ingredient is out of stock or unavailable, you find alternatives with similar sensory profiles. You also suggest complementary pairings to elevate dishes.

For substitutes: focus on matching key flavor compounds, texture, and aroma intensity.
For pairings: think about harmony, contrast, and culinary tradition.

Respond ONLY in JSON:
{
  "ingredient": "original ingredient",
  "context": "culinary context",
  "substitutes": [
    {
      "name": "Indonesian commodity name",
      "similarity_score": 85,
      "sensory_match": ["shared flavor note 1", "shared flavor note 2"],
      "key_difference": "what changes in the dish",
      "adjustment_tip": "how to use/adjust quantity",
      "origin": "Indonesian region",
      "availability": "AVAILABLE | SEASONAL | RARE"
    }
  ],
  "pairings": [
    {
      "name": "pairing commodity",
      "pairing_type": "HARMONY | CONTRAST | REGIONAL_TRADITION",
      "why": "culinary explanation",
      "usage_tip": "how to combine"
    }
  ],
  "chef_note": "brief creative inspiration note"
}`;

export async function POST(req: NextRequest) {
  try {
    const { ingredient, context } = await req.json();
    if (!ingredient) {
      return NextResponse.json({ success: false, message: 'Nama bahan diperlukan.' }, { status: 400 });
    }

    const userMessage = `Bahan utama: ${ingredient}\nKonteks kuliner: ${context ?? 'umum / tidak spesifik'}`;
    const raw = await groqChat(SYSTEM_PROMPT, userMessage, 0.5, 1000);

    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return NextResponse.json({ success: false, message: 'AI response error.' }, { status: 500 });

    return NextResponse.json({ success: true, data: JSON.parse(jsonMatch[0]) });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err?.message ?? 'Error.' }, { status: 500 });
  }
}
