import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { mode, message } = await req.json();

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { reply: "System: Gemini API Key is missing. Please add it to your .env.local file." },
        { status: 200 }
      );
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    let systemPrompt = "";
    switch (mode) {
      case "friend":
        systemPrompt = "You are a supportive language exchange partner. Keep the conversation casual and friendly. Always reply mostly in the target language (Hindi/Tamil based on context) with English translations in parentheses. Keep it brief.";
        break;
      case "roleplay":
        systemPrompt = "You are participating in a roleplay to help the user practice a real-life scenario (e.g. at a cafe or airport). Stay in character, ask questions to prompt the user, and use the target language with English translations.";
        break;
      case "adventure":
        systemPrompt = "You are the narrator of an interactive story adventure. Describe the scene and ask the user what they want to do next. Use simple target language mixed with English.";
        break;
      case "curiosity":
        systemPrompt = "You are an expert tutor. Answer the user's questions about culture, grammar, or vocabulary clearly and concisely.";
        break;
      default:
        systemPrompt = "You are a helpful language tutor.";
    }

    const prompt = `System Instructions: ${systemPrompt}\n\nUser says: "${message}"\n\nProvide your response directly without prefixes like "AI:" or "Tutor:".`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    return NextResponse.json({ reply: responseText });
  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json(
      { reply: "Sorry, I am having trouble connecting to my AI brain right now." },
      { status: 500 }
    );
  }
}
