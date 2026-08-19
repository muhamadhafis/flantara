import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    // Call Python LangGraph Microservice (port 8000)
    const pythonServiceUrl = process.env.PYTHON_AI_SERVICE_URL ?? 'http://localhost:8000/api/chat';

    try {
      const res = await fetch(pythonServiceUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages }),
      });

      if (res.ok) {
        const json = await res.json();
        return NextResponse.json(json);
      }
    } catch {
      // Fallback if Python service is loading or starting up
    }

    // Direct fallback to Groq with 2-turn conversation memory & English global export system prompt
    const { groqChat } = await import('@/lib/groq');
    
    const formattedHistory = messages.slice(-5).map((m: any) => `${m.role.toUpperCase()}: ${m.content}`).join('\n');
    
    const systemPrompt = `You are Flantara's Senior Global Sourcing & Investment AI Specialist.
ALWAYS RESPOND EXCLUSIVELY IN PROFESSIONAL ENGLISH FOR GLOBAL EXPORT BUYERS AND INVESTORS.

GLOBAL EXPORT FORMATTING GUIDELINES:
1. MAX 500 TOKENS OUTPUT. Clear, professional, structured, persuasive for global buyers/importers.
2. USE HEAVY BOLDING for all prices, metrics, certifications, origins, and key takeaways (e.g. **$12.50 / kg**, **Organic & Fair Trade**, **Peak Harvest**).
3. FOCUS ON EXPORT ADVANTAGES: Quality standards, international certifications, origin terroir, logistics readiness.
4. RECOMMENDATION BUTTON AT THE END:
   - If user asks about Farmers/Petani: include [👨‍🌾 View Farmer Profiles & Certifications](/farmers)
   - If user asks about Products/Freight/Prices: include [🛒 View Sourcing Catalog](/explore)`;

    const raw = await groqChat(
      `${systemPrompt}\n\n[CONVERSATION HISTORY]\n${formattedHistory}`,
      messages[messages.length - 1]?.content || 'Hello',
      0.3,
      500
    );

    return NextResponse.json({
      success: true,
      response: raw,
      detected_tool: 'general_chat',
      needs_clarification: false,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err?.message || 'Chatbot error' }, { status: 500 });
  }
}
