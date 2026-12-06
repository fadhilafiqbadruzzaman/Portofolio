import { NextRequest, NextResponse } from "next/server";
import { insertLocalRecord } from "@/lib/local-store";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { isValidEmail, stripControlChars } from "@/lib/security";
import { getAdminSupabase, getPublicSupabase, isSupabaseConfigured } from "@/lib/supabase";

const CONTACT_MAX_REQUESTS = 5;
const CONTACT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const limit = checkRateLimit("contact-submit", ip, CONTACT_MAX_REQUESTS, CONTACT_WINDOW_MS);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Terlalu banyak permintaan. Coba lagi dalam ${limit.retryAfterSeconds} detik.` },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } }
    );
  }

  try {
    const body = await req.json();
    const name = stripControlChars(String(body?.name || "")).trim().slice(0, 100);
    const email = stripControlChars(String(body?.email || "")).trim().slice(0, 120);
    const topic = stripControlChars(String(body?.topic || "General")).trim().slice(0, 60);
    const mode = body?.mode === "call" ? "call" : "message";
    const message = stripControlChars(String(body?.message || "")).trim().slice(0, 3000);

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Format email tidak valid." },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      insertLocalRecord("contact_messages", {
        name,
        email,
        topic,
        mode,
        message,
        is_read: false,
      });
      return NextResponse.json({ ok: true, local: true }, { status: 201 });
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
      console.error("[api/contact POST]", error.message);
      return NextResponse.json({ error: "Gagal mengirim pesan." }, { status: 500 });
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
