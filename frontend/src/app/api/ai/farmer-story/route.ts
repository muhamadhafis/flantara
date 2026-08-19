import { NextRequest, NextResponse } from 'next/server';
import { groqChat } from '@/lib/groq';

const STORY_SYSTEM_PROMPT = `You are Flantara's Farm Story Generator — a specialist in creating verified, editorial-quality origin stories for premium Indonesian farmers.

CRITICAL GROUNDING RULES (ZERO HALLUCINATION POLICY):
1. ONLY use facts explicitly stated in the farmer's input. DO NOT invent awards, certifications, years, or locations not mentioned.
2. If a fact is uncertain, omit it entirely. Never guess.
3. Sensory tags must come DIRECTLY from cultivation/post-harvest methods mentioned (e.g. "7-day fermentation" → "Complex Ferment Profile").
4. Specialist Badge: only assign if the dominant commodity is clearly mentioned ≥2 times (e.g. "cacao" → "Cocoa Specialist").

OUTPUT FORMAT (JSON only, no extra text):
{
  "farmStory": "3-4 sentence editorial origin story in high-quality English. Poetic, grounded, professional. Suitable for luxury buyers & global chefs.",
  "sensoryTags": ["up to 5 sensory/terroir tags derived strictly from input facts"],
  "specialistBadge": "e.g. Cocoa Specialist | Vanilla Grower | Spice Master | null if unclear",
  "profileHeadline": "One sharp headline (max 12 words) for the farmer's public profile card"
}`;

export async function POST(req: NextRequest) {
  try {
    const { formData, freeText, pdfText } = await req.json();

    // Build grounded input context
    let inputContext = '';

    if (pdfText?.trim()) {
      inputContext += `[Uploaded Document Content]\n${pdfText.slice(0, 3000)}\n\n`;
    }
    if (freeText?.trim()) {
      inputContext += `[Farmer's Own Words]\n${freeText}\n\n`;
    }
    if (formData && Object.keys(formData).length > 0) {
      inputContext += `[Structured Farm Data]\n`;
      const fieldLabels: Record<string, string> = {
        farmName: 'Farm Name',
        farmLocation: 'Location & Region',
        commodity: 'Primary Commodity',
        yearsExperience: 'Years of Experience',
        soilInfo: 'Soil Type & Altitude',
        cultivationMethod: 'Cultivation Method',
        harvestMethod: 'Harvest Technique',
        fermentationDuration: 'Post-Harvest / Fermentation',
        dryingMethod: 'Drying Method',
        certifications: 'Certifications Held',
        familyHistory: 'Family & Farm History',
        additionalDetails: 'Additional Processing Notes',
      };
      for (const [key, label] of Object.entries(fieldLabels)) {
        if (formData[key]?.trim()) {
          inputContext += `- ${label}: ${formData[key]}\n`;
        }
      }
    }

    if (!inputContext.trim()) {
      return NextResponse.json({ success: false, message: 'Please provide farm background information.' }, { status: 400 });
    }

    const raw = await groqChat(STORY_SYSTEM_PROMPT, inputContext, 0.35, 600, 'farmer');

    // Parse JSON from response
    let parsed: any = null;
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try { parsed = JSON.parse(jsonMatch[0]); } catch { /* fallback below */ }
    }

    if (!parsed?.farmStory) {
      parsed = {
        farmStory: raw.slice(0, 500) || 'A dedicated Indonesian farmer with deep roots in sustainable agriculture, committed to quality from soil to harvest.',
        sensoryTags: ['Premium Origin', 'Artisanal Process'],
        specialistBadge: null,
        profileHeadline: 'Verified Indonesian Premium Farmer',
      };
    }

    return NextResponse.json({ success: true, data: parsed });
  } catch (err: any) {
    const isKeyError = err?.message?.includes('GROQ_API_KEY');
    return NextResponse.json(
      { success: false, message: isKeyError ? '🔑 GROQ_API_KEY not set in .env.local' : 'Story generation failed. Try again.' },
      { status: isKeyError ? 503 : 500 }
    );
  }
}
