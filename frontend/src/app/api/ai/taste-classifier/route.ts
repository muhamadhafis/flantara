import { NextRequest, NextResponse } from 'next/server';
import { groqChat } from '@/lib/groq';

const SYSTEM_PROMPT = `You are Flantara's Buyer Taste/Style Classifier AI. You analyze a buyer's search and purchase history to classify their culinary style and preferences.

Given a list of search queries or purchased commodities, classify the buyer into one or more culinary style profiles.

Available profiles:
- "spice-forward" — loves bold spices: chili, cloves, black pepper
- "french-pastry-focused" — vanilla, cacao, fine baking ingredients  
- "tropical-fusion" — exotic tropical fruits, coconut, citrus
- "specialty-coffee" — arabica, single-origin coffee enthusiast
- "plant-based-wellness" — herbal, superfood, antioxidant-rich
- "artisan-chocolatier" — premium cacao, cocoa butter, fermentation
- "umami-savory" — earthy spices, fermented, robust flavors
- "aromatic-tea-herbalist" — floral, delicate, light aromatics

Respond ONLY in JSON:
{
  "primary_style": "style-name",
  "secondary_styles": ["style2", "style3"],
  "confidence": 0.85,
  "description": "1-2 sentence explanation of this buyer's culinary identity",
  "recommendations": ["keyword1", "keyword2", "keyword3"],
  "badge_label": "Short display label (e.g. 'Spice Artisan', 'Pastry Master')",
  "badge_emoji": "single emoji"
}`;

export async function POST(req: NextRequest) {
  try {
    const { history } = await req.json();
    if (!history || !Array.isArray(history) || history.length === 0) {
      return NextResponse.json({ success: false, message: 'Riwayat pencarian/pembelian diperlukan.' }, { status: 400 });
    }

    const userMessage = `Riwayat pencarian dan pembelian buyer:\n${history.map((h: string, i: number) => `${i + 1}. ${h}`).join('\n')}`;
    const raw = await groqChat(SYSTEM_PROMPT, userMessage, 0.3, 600);

    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json({ success: false, message: 'AI response error.' }, { status: 500 });
    }

    return NextResponse.json({ success: true, data: JSON.parse(jsonMatch[0]) });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err?.message ?? 'Error.' }, { status: 500 });
  }
}
