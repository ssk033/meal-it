import { NextResponse } from "next/server";

const API_BASE_URL = process.env.API_BASE_URL || "http://127.0.0.1:8000";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const message = typeof body?.message === "string" ? body.message : "";
    const anonymousKey = typeof body?.anonymousKey === "string" ? body.anonymousKey : "chef-user";

    if (!message) {
      return NextResponse.json({ error: "Message required" }, { status: 400 });
    }

    if (message === "__check_model__") {
      return NextResponse.json({ reply: "Model ready", modelAvailable: true });
    }

    const response = await fetch(`${API_BASE_URL}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message,
        user_id: anonymousKey,
        is_initial_message: false,
      }),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return NextResponse.json(
        { error: data?.error || "Failed to fetch response", reply: data?.details || "Service unavailable" },
        { status: response.status }
      );
    }

    return NextResponse.json({ reply: data?.message || "No response generated." });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown server error";
    return NextResponse.json({ error: message, reply: "Failed to process your request." }, { status: 500 });
  }
}
