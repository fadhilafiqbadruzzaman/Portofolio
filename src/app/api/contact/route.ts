import { NextRequest, NextResponse } from "next/server";
import { getAdminSupabase, getPublicSupabase, isSupabaseConfigured } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim().slice(0, 100);
    const email = String(body.email || "").trim().slice(0, 120);
    const topic = String(body.topic || "General").trim().slice(0, 60);
    const mode = body.mode === "call" ? "call" : "message";
    const message = String(body.message || "").trim().slice(0, 3000);

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        {
          error:
            "Supabase is not configured yet. Add Supabase keys in .env.local to store contact messages.",
        },
        { status: 503 }
      );
    }

    const supabase = getAdminSupabase() || getPublicSupabase();
    if (!supabase) {
      return NextResponse.json({ error: "Supabase unavailable." }, { status: 500 });
    }

    const { error } = await supabase.from("contact_messages").insert({
      name,
      email,
      topic,
      mode,
      message,
      is_read: false,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
