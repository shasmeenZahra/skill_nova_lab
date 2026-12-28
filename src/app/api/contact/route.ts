import { NextResponse } from "next/server";
import { getMongoClient } from "@/lib/mongodb";

const allowedServices = new Set([
  "Website / Web App",
  "AI Chatbot / Automation",
  "Design (Logo / Branding / Social)",
  "Video Editing",
  "Something else",
]);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      service?: string;
      message?: string;
    };
    const name = body.name?.trim();
    const email = body.email?.trim().toLowerCase();
    const service = body.service?.trim();
    const message = body.message?.trim();

    if (!name || !email || !service || !message) {
      return NextResponse.json({ error: "Please complete all fields." }, { status: 400 });
    }

    if (!allowedServices.has(service) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please check your form details." }, { status: 400 });
    }

    const client = await getMongoClient();
    await client.db(process.env.MONGODB_DB || "skillnova").collection("contacts").insertOne({
      name,
      email,
      service,
      message,
      createdAt: new Date(),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact submission failed", error);
    return NextResponse.json({ error: "We could not save your message. Please try again." }, { status: 500 });
  }
}
