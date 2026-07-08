// app/api/extract-receipt/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { callGroqVisionAPI } from '@/utils/groq';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { image } = body; // Base64 image string from frontend

    if (!image) {
      return NextResponse.json({ error: 'Image data matrix required' }, { status: 400 });
    }

    // Trigger Groq Vision Model parsing pipeline
    const extractedData = await callGroqVisionAPI(image);

    return NextResponse.json({ success: true, data: extractedData });
  } catch (error: any) {
    console.error("Backend Parsing Failure:", error);
    return NextResponse.json({ error: error.message || 'Internal AI core processing error' }, { status: 500 });
  }
}