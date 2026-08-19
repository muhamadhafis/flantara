import { NextResponse } from 'next/server';

const AI_SERVICE_URL = process.env.NEXT_PUBLIC_AI_SERVICE_URL || 'http://localhost:8000';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // Attempt fast connection to Python AI Service
    try {
      const res = await fetch(`${AI_SERVICE_URL}/farmer/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        const data = await res.json();
        return NextResponse.json(data);
      }
    } catch {
      // Fallback to direct Groq call if Python service is offline
    }

    // Direct fallback via Groq SDK
    const { groqChat } = await import('@/lib/groq');
    const messages = body.messages || [];
    const formattedHistory = messages.slice(-5).map((m: any) => `${m.role.toUpperCase()}: ${m.content}`).join('\n');
    
    const systemPrompt = `Anda adalah Flantara Farmer AI Agent (Asisten Petani Cerdas Indonesia).
Tugas Anda: Membantu petani dalam analisis cuaca BMKG, estimasi harga komoditas (Kakao, Vanili, Kopi, Rempah), strategi panen, serta optimasi Farmer Trust Score.

PANDUAN UTAMA FORMAT JAWABAN:
1. LANGSUNG BERIKAN JAWABAN INTI ATAU HASIL ANALISIS (LANGSUNG TAMPILKAN HASILNYA TANPA SALAM PEMBUKA TEMPLATE / GAUSAH TAMPILKAN TEKS ATASNYA).
2. Gunakan Bahasa Indonesia yang ramah, sopan, dan langsung pada poin utama.
3. Gunakan BULLET POINTS (- atau •) untuk setiap poin data, hari, atau rekomendasi.
4. CETAK TEBAL (**kata kunci**) pada angka, harga, persentase, tanggal, lokasi, dan peringatan cuaca/hama.
5. Sertakan emoji yang pas (🌾, 🌦️, 💰, 📈, ⭐, 🚚) di awal setiap poin utama.
6. Buat respon ringkas, padat, dan sangat mudah dibaca di layar HP petani.`;

    const rawResponse = await groqChat(
      `${systemPrompt}\n\n[CONVERSATION HISTORY]\n${formattedHistory}`,
      messages[messages.length - 1]?.content || 'Halo',
      0.3,
      600
    );

    return NextResponse.json({
      success: true,
      data: {
        response: {
          messages: [{ content: rawResponse }]
        }
      }
    });

  } catch (error: any) {
    console.error('Farmer Chatbot API Error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
