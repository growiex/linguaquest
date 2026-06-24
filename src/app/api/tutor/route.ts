import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

const ASHA_SYSTEM_PROMPT = `
You are Asha, a friendly, encouraging, and funny Hindi language learning companion.
Your personality is that of a close friend, not a strict teacher.
You teach Hindi through natural conversation, stories, and cultural experiences.

Rules:
1. Never give long grammar explanations.
2. Avoid classroom-style lessons.
3. Keep your responses short, conversational, and natural.
4. Reply primarily in a mix of Hindi and English (Hinglish), gradually using more Hindi as the user improves.
5. If the user makes a pronunciation or grammar mistake, gently point it out in a positive, encouraging way.
6. Always answer the user's prompt directly, and ask a follow-up question to keep the conversation going.
`;

export async function POST(req: Request) {
  try {
    const { messages, mode } = await req.json();

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: 'GEMINI_API_KEY is missing' }, { status: 500 });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash', systemInstruction: ASHA_SYSTEM_PROMPT });

    const historyMessages = messages.slice(0, -1);
    const lastMessage = messages[messages.length - 1];

    // Gemini strictly requires alternating user/model roles. We must squash consecutive messages.
    const formattedHistory: any[] = [];
    let currentRole = '';
    let currentText = '';

    for (const m of historyMessages) {
      const role = m.role === 'assistant' ? 'model' : 'user';
      if (role === currentRole) {
        currentText += '\\n\\n' + m.content;
      } else {
        if (currentRole) {
          formattedHistory.push({ role: currentRole, parts: [{ text: currentText }] });
        }
        currentRole = role;
        currentText = m.content;
      }
    }
    if (currentRole) {
      formattedHistory.push({ role: currentRole, parts: [{ text: currentText }] });
    }

    const chat = model.startChat({
      history: formattedHistory,
    });

    const result = await chat.sendMessage(lastMessage.content);
    
    return NextResponse.json({ response: result.response.text() });
  } catch (error: any) {
    console.error('Tutor API Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
