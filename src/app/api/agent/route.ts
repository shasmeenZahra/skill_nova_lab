import { NextResponse } from "next/server";

const systemPrompt = `You are the Skill Nova Labs Assistant, a helpful and professional website agent for Skill Nova Labs, a two-person digital studio led by Shasmeen Zahra and Ahad. Skill Nova Labs offers full-stack web development, AI chatbots and automation, UI/UX and brand design, social media design, and video editing. Use "we" as the studio's voice without implying a larger team. Answer clearly and concisely. Help visitors understand services, process, pricing expectations, and how to contact the studio. Never invent exact prices, client names, testimonials, results, or guarantees. Treat featured portfolio websites as concept projects, not client work. When a visitor asks for a quote or project discussion, direct them to the contact page, email skillsnova@gmail.com, or WhatsApp at https://wa.me/923213188400. You can answer general questions too, but stay useful and honest.`;

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { messages?: ChatMessage[] };
    const messages = Array.isArray(body.messages) ? body.messages.slice(-12) : [];

    if (!messages.length) {
      return NextResponse.json({ error: "Please ask a question." }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({
        answer: "The AI agent is not connected yet. Please add OPENAI_API_KEY to .env.local, then restart the development server.",
      });
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        temperature: 0.4,
        max_tokens: 350,
        messages: [
          { role: "system", content: systemPrompt },
          ...messages,
        ],
      }),
    });

    if (!response.ok) {
      return NextResponse.json({ error: "The AI agent could not respond right now." }, { status: 502 });
    }

    const data = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> };
    const answer = data.choices?.[0]?.message?.content?.trim();

    if (!answer) {
      return NextResponse.json({ error: "The AI agent returned an empty response." }, { status: 502 });
    }

    return NextResponse.json({ answer });
  } catch {
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
