import crypto from "crypto";
import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { normalizeAccentColor } from "@/lib/data";
import { insertLocalRecord, readLocalStore } from "@/lib/local-store";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { isValidHexColor, stripControlChars } from "@/lib/security";
import { getAdminSupabase, getPublicSupabase, isSupabaseConfigured } from "@/lib/supabase";

const WALL_MAX_POSTS = 10;
const WALL_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_DRAWING_DATA_URL_LEN = 500_000;

function parseSafePngDataUrl(raw: string): Buffer | null {
  if (!raw || raw.length > MAX_DRAWING_DATA_URL_LEN) return null;
  const match = /^data:image\/png;base64,([A-Za-z0-9+/=]+)$/.exec(raw);
  if (!match) return null;

  const buffer = Buffer.from(match[1], "base64");
  if (
    buffer.length < 8 ||
    buffer.length > 380_000 ||
    buffer[0] !== 0x89 ||
    buffer[1] !== 0x50 ||
    buffer[2] !== 0x4e ||
    buffer[3] !== 0x47
  ) {
    return null;
  }
  return buffer;
}

export async function GET() {
  if (!isSupabaseConfigured()) {
    const pins = readLocalStore().board_pins.map((p) => ({
      ...p,
      color: normalizeAccentColor(p.color, "#550000"),
    }));
    return NextResponse.json({ pins, supabaseConnected: false });
  }
  const supabase = getPublicSupabase();
  if (!supabase) {
    return NextResponse.json({ pins: [], supabaseConnected: false });
  }
  const { data, error } = await supabase
    .from("board_pins")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    console.error("[api/wall GET]", error.message);
    return NextResponse.json({ error: "Gagal memuat visitor wall." }, { status: 500 });
  }
  const pins = (data || []).map((p) => ({
    ...p,
    color: normalizeAccentColor(p.color, "#550000"),
  }));
  return NextResponse.json({ pins, supabaseConnected: true });
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const limit = checkRateLimit("wall-submit", ip, WALL_MAX_POSTS, WALL_WINDOW_MS);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Terlalu banyak kiriman. Coba lagi dalam ${limit.retryAfterSeconds} detik.` },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } }
    );
  }

  try {
    const body = await req.json();
    const authorName = stripControlChars(String(body?.author_name || "")).trim().slice(0, 60);
    const authorHandle = stripControlChars(String(body?.author_handle || "")).trim().slice(0, 60);
    const note = stripControlChars(String(body?.note || "")).trim().slice(0, 180);
    const rawColor = String(body?.color || "").trim();
    const color = isValidHexColor(rawColor) ? rawColor : "#550000";
    const drawingDataUrl = typeof body?.drawing_data_url === "string" ? body.drawing_data_url : "";

    if (!authorName) {
      return NextResponse.json({ error: "Name is required." }, { status: 400 });
    }

    const pngBuffer = drawingDataUrl ? parseSafePngDataUrl(drawingDataUrl) : null;
    if (drawingDataUrl && !pngBuffer) {
      return NextResponse.json(
        { error: "Gambar tidak valid atau melebihi batas ukuran." },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      let drawingUrl = "";
      if (pngBuffer) {
        const dir = path.join(process.cwd(), "public", "uploads", "drawings");
        fs.mkdirSync(dir, { recursive: true });
        const filename = `pin-${Date.now()}-${crypto.randomBytes(4).toString("hex")}.png`;
        fs.writeFileSync(path.join(dir, filename), pngBuffer);
        drawingUrl = `/uploads/drawings/${filename}`;
      }
      const pin = insertLocalRecord("board_pins", {
        author_name: authorName,
        author_handle: authorHandle,
        note,
        color,
        drawing_url: drawingUrl,
        avatar_url: "",
      });
      return NextResponse.json({ pin, local: true }, { status: 201 });
    }

    const supabase = getAdminSupabase() || getPublicSupabase();
    if (!supabase) {
      return NextResponse.json({ error: "Supabase client unavailable." }, { status: 500 });
    }

    let drawingUrl = "";
    if (pngBuffer) {
      const filename = `pin-${Date.now()}-${crypto.randomBytes(4).toString("hex")}.png`;

      const { error: uploadErr } = await supabase.storage
        .from("drawings")
        .upload(filename, pngBuffer, {
          contentType: "image/png",
          upsert: false,
        });

      if (!uploadErr) {
        const { data: pub } = supabase.storage.from("drawings").getPublicUrl(filename);
        drawingUrl = pub.publicUrl;
      } else {
        drawingUrl = drawingDataUrl.length < 150000 ? drawingDataUrl : "";
      }
    }

    const { data, error } = await supabase
      .from("board_pins")
      .insert({
        author_name: authorName,
        author_handle: authorHandle,
        note,
        color,
        drawing_url: drawingUrl,
        avatar_url: "",
      })
      .select()
      .single();

    if (error) {
      console.error("[api/wall POST]", error.message);
      return NextResponse.json({ error: "Gagal menyimpan pin." }, { status: 500 });
    }

    return NextResponse.json({ pin: data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
