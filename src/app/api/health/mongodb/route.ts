import { NextResponse } from "next/server";
import { getMongoClient } from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await getMongoClient();
    await client.db(process.env.MONGODB_DB || "skillnova").command({ ping: 1 });

    return NextResponse.json({ connected: true });
  } catch (error) {
    console.error("MongoDB health check failed", error);
    return NextResponse.json(
      {
        connected: false,
        error: process.env.NODE_ENV === "development" && error instanceof Error ? error.message : undefined,
      },
      { status: 503 },
    );
  }
}
