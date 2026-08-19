import { NextRequest, NextResponse } from 'next/server';
import { groqChat } from '@/lib/groq';

const SYSTEM_PROMPT = `You are Flantara's AI Menu Ingredient Analyzer. You match menu items to Indonesian agricultural commodities.

CRITICAL RULES — READ CAREFULLY:
1. ONLY extract dishes/menu items that are EXPLICITLY written in the input text. Do NOT invent, guess, or add any dish not mentioned.
2. If the document mentions 5 dishes → output exactly 5. If it mentions 1 → output 1. Never add extras.
3. Use the EXACT dish name as written in the document (preserve original language: English, Indonesian, French, etc.)
4. For each dish, list its actual required ingredients, then recommend the Indonesian commodity that supplies that ingredient.
5. NEVER hallucinate menu items. If uncertain about a name, copy it verbatim from the text.

TASK:
- Read the provided document text carefully word by word.
- Extract every dish/menu item name exactly as written.
- For each dish, identify what ingredients it needs.
- For each ingredient, recommend a specific premium Indonesian commodity that supplies it.

OUTPUT — Respond ONLY with valid JSON, no extra text, no thinking, no explanation:
{
  "document_title": "exact title or restaurant name found in the text",
  "document_context": "one sentence describing what the document is about based on its actual content",
  "detected_menus": [
    {
      "id": "menu-1",
      "name": "EXACT dish name copied from the document",
      "category": "Dessert | Main Course | Beverage | Sauce | Pastry | Snack | Appetizer",
      "emoji": "single relevant emoji",
      "description": "brief description of this dish as described in the document",
      "required_ingredients": ["ingredient1", "ingredient2", "ingredient3"],
      "recommended_commodities": [
        {
          "name": "Indonesian commodity name",
          "variety": "specific variety",
          "why": "this ingredient is needed for [dish name] because [reason]",
          "suggested_origin": "Specific Indonesian region",
          "flavor_notes": ["note1", "note2"],
          "urgency": "AVAILABLE_NOW",
          "harvest_status": "Panen Aktif",
          "searchKeyword": "short search keyword"
        }
      ]
    }
  ]
}

urgency: "AVAILABLE_NOW" | "PRE_ORDER" | "SEASONAL"
harvest_status: "Panen Aktif" | "Pre-Order Dibuka" | "Panen Musiman" | "Stok Terbatas"

Indonesian commodity examples by ingredient:
- Vanilla/Vanili → Vanili Planifolia Alor, Vanili Flores
- Chocolate/Cacao → Kakao Trinitario Berau, Kakao Sulawesi
- Cinnamon/Kayu Manis → Kayu Manis Kerinci
- Coffee/Kopi → Arabika Gayo, Arabika Flores, Arabika Toraja, Robusta Lampung
- Pepper/Lada → Lada Putih Bangka, Lada Hitam Lampung
- Clove/Cengkeh → Cengkeh Maluku
- Nutmeg/Pala → Pala Banda
- Chili/Cabai → Cabai Katokkon Toraja
- Mango/Mangga → Mangga Harum Manis Probolinggo
- Coconut/Kelapa → Kelapa Dalam Sulawesi
- Ginger/Jahe → Jahe Merah Jawa
- Turmeric/Kunyit → Kunyit Jawa
`;

/** Strip Qwen3 <think>...</think> reasoning blocks before parsing JSON */
function stripThinking(raw: string): string {
  return raw.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
}

export async function POST(req: NextRequest) {
  try {
    const { text, pdfText } = await req.json();

    let inputText = '';
    if (pdfText && pdfText.trim().length > 10) {
      inputText = `[DOCUMENT TEXT — READ THIS CAREFULLY AND EXTRACT ONLY DISHES MENTIONED BELOW]:
---
${pdfText}
---
${text ? `[Additional notes from user]: ${text}` : ''}`;
    } else if (text?.trim()) {
      inputText = text;
    } else {
      return NextResponse.json({ success: false, message: 'Input teks tidak boleh kosong.' }, { status: 400 });
    }

    const raw = await groqChat(SYSTEM_PROMPT, inputText, 0.1, 4000);

    // Strip <think> blocks from Qwen3 models, then find JSON
    const cleaned = stripThinking(raw);
    let parsed: any = null;

    // Try full string first, then progressively smaller substrings
    // to handle truncation at token limit
    const jsonStart = cleaned.indexOf('{');
    if (jsonStart !== -1) {
      const jsonStr = cleaned.slice(jsonStart);
      // Try parsing as-is
      try {
        parsed = JSON.parse(jsonStr);
      } catch {
        // Try to find last complete JSON by removing trailing incomplete content
        let attempt = jsonStr;
        for (let trim = 0; trim < 200; trim++) {
          const lastBrace = attempt.lastIndexOf('}');
          if (lastBrace === -1) break;
          attempt = attempt.slice(0, lastBrace + 1);
          try {
            parsed = JSON.parse(attempt);
            break;
          } catch { /* keep trimming */ }
        }
      }
    }

    // Only use fallback if truly nothing was parsed
    if (!parsed || !Array.isArray(parsed.detected_menus) || parsed.detected_menus.length === 0) {
      return NextResponse.json({
        success: false,
        message: 'AI tidak berhasil menganalisis dokumen. Pastikan dokumen berisi teks menu yang terbaca.',
      }, { status: 422 });
    }

    // Ensure each menu has unique id
    parsed.detected_menus = parsed.detected_menus.map((m: any, i: number) => ({ ...m, id: m.id || `menu-${i + 1}` }));

    // Fetch real products for each commodity across all menus
    const rawApiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3010/api';
    const apiBase = rawApiBase.endsWith('/api') ? rawApiBase : `${rawApiBase.replace(/\/+$/, '')}/api`;
    const enrichedMenus = await Promise.all(
      parsed.detected_menus.map(async (menu: any) => {
        const enrichedCommodities = await Promise.all(
          (menu.recommended_commodities ?? []).map(async (commodity: any) => {
            try {
              const res = await fetch(`${apiBase}/products?search=${encodeURIComponent(commodity.searchKeyword)}&limit=3`);
              const data = await res.json();
              return { ...commodity, realProducts: data?.data ?? [] };
            } catch {
              return { ...commodity, realProducts: [] };
            }
          })
        );
        return { ...menu, recommended_commodities: enrichedCommodities };
      })
    );

    return NextResponse.json({ success: true, data: { ...parsed, detected_menus: enrichedMenus } });

  } catch (err: any) {
    const msg = err?.message ?? 'Unknown error';
    const isKeyError = msg.includes('GROQ_API_KEY');
    return NextResponse.json(
      { success: false, message: isKeyError ? '🔑 GROQ_API_KEY belum diset di frontend/.env.local' : 'AI Matcher error. Coba lagi.' },
      { status: isKeyError ? 503 : 500 }
    );
  }
}
