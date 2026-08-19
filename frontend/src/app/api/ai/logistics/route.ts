import { NextRequest, NextResponse } from 'next/server';
import { groqChat } from '@/lib/groq';

const SYSTEM_PROMPT = `You are Flantara's Logistics & Customs Estimator AI for Indonesian agricultural commodity exports.

You have expert knowledge of:
- Indonesian export regulations and procedures (BPOM, quarantine, phytosanitary certificates)
- International customs duties for agricultural commodities
- Cold chain logistics for perishable items
- Freight costs from Indonesian ports to global destinations
- Required documents: Certificate of Origin, Phytosanitary Certificate, MSDS, etc.
- Common destination markets: EU, USA, Japan, Australia, Middle East, Singapore

Respond ONLY in JSON:
{
  "origin": "Indonesian city/port",
  "destination": "destination country/city",
  "commodity": "commodity name",
  "weight_kg": 0,
  "estimated_freight_usd": { "sea": 0, "air": 0 },
  "transit_days": { "sea": "X-Y days", "air": "X-Y days" },
  "customs_duty_percentage": "X%",
  "customs_duty_estimated_usd": 0,
  "vat_percentage": "X%",
  "total_landed_cost_estimate_usd": 0,
  "required_documents": ["doc1", "doc2"],
  "special_requirements": ["requirement1"],
  "recommended_port": "port name",
  "tips": ["tip1", "tip2"],
  "warning": "any important warning or null"
}`;

export async function POST(req: NextRequest) {
  try {
    const { origin, destination, weightKg, commodity } = await req.json();
    if (!origin || !destination || !commodity) {
      return NextResponse.json({ success: false, message: 'Origin, destination, dan commodity diperlukan.' }, { status: 400 });
    }

    const userMessage = `Origin: ${origin}, Indonesia\nDestinasi: ${destination}\nKomoditas: ${commodity}\nBerat: ${weightKg ?? 100} kg`;
    const raw = await groqChat(SYSTEM_PROMPT, userMessage, 0.2, 900);

    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return NextResponse.json({ success: false, message: 'AI response error.' }, { status: 500 });

    return NextResponse.json({ success: true, data: JSON.parse(jsonMatch[0]) });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err?.message ?? 'Error.' }, { status: 500 });
  }
}
