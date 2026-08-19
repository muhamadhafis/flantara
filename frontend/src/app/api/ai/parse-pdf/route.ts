import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;
    if (!file) {
      return NextResponse.json({ success: false, message: 'File PDF tidak ditemukan.' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const uint8 = new Uint8Array(arrayBuffer);

    // Menggunakan pdfjs-dist langsung untuk menghindari error isDebugMode pdf-parse di Next.js
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');
    
    // Nonaktifkan worker agar jalan di Node.js environment tanpa file eksternal
    const path = await import('path');
    pdfjsLib.GlobalWorkerOptions.workerSrc = path.resolve(process.cwd(), 'node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs');

    const loadingTask = pdfjsLib.getDocument({ 
      data: uint8, 
      useWorkerFetch: false, 
       
    });
    
    const pdfDoc = await loadingTask.promise;

    const texts: string[] = [];
    for (let i = 1; i <= pdfDoc.numPages; i++) {
      const page = await pdfDoc.getPage(i);
      const content = await page.getTextContent();
      const pageText = (content.items as any[])
        .map((item) => item.str || '')
        .join(' ');
      texts.push(pageText);
    }

    const extractedText = texts.join('\n').trim();

    return NextResponse.json({
      success: true,
      text: extractedText,
      numPages: pdfDoc.numPages,
      hasText: extractedText.length > 10,
    });

  } catch (err: any) {
    console.error('[parse-pdf] Error:', err?.message?.substring(0, 300));
    return NextResponse.json(
      { success: false, message: 'Gagal memproses PDF: ' + (err?.message?.substring(0, 100) || 'unknown error') },
      { status: 500 }
    );
  }
}
