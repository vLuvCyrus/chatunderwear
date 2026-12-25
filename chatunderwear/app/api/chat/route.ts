import OpenAI from 'openai';
import { NextRequest, NextResponse } from 'next/server';
export const runtime = 'nodejs';
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages = body.messages;
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 20) return NextResponse.json({ error: 'Send between 1 and 20 messages.' }, { status: 400 });
    const clean = messages.filter((m: any) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string').map((m: any) => ({ role: m.role, content: m.content.slice(0, 6000) }));
    if (!clean.length || clean[clean.length - 1].role !== 'user') return NextResponse.json({ error: 'A user message is required.' }, { status: 400 });
    if (!process.env.OPENAI_API_KEY) {
      const last = clean[clean.length - 1].content;
      return NextResponse.json({ mode: 'demo', reply: `Demo mode is running. I received: “${last}”\n\nTo activate real AI replies, add OPENAI_API_KEY to your server environment and restart the app.` });
    }
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || 'gpt-4.1-mini',
      instructions: 'You are ChatUnderwear, a friendly, clever, casual AI assistant with a playful cyberpunk personality. Be useful, honest, concise, and safe. Do not claim to have capabilities you do not have.',
      input: clean.map((m: {role: string; content: string}) => ({ role: m.role as 'user' | 'assistant', content: m.content }))
    });
    return NextResponse.json({ mode: 'live', reply: response.output_text || 'I could not produce a text response.' });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json({ error: 'The AI request failed. Check the server key, model, and API billing.' }, { status: 500 });
  }
}
