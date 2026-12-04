import { NextRequest, NextResponse } from "next/server";
import { getAdminSupabase, getPublicSupabase, isSupabaseConfigured } from "@/lib/supabase";

export async function GET() {
  const supabase = getPublicSupabase();
  if (!supabase || !isSupabaseConfigured()) {
    return NextResponse.json({ pins: [], supabaseConnected: false });
  }
  const { data, error } = await supabase
    .from("board_pins")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ pins: data || [], supabaseConnected: true });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const authorName = String(body.author_name || "").trim().slice(0, 60);
    const authorHandle = String(body.author_handle || "").trim().slice(0, 60);
    const note = String(body.note || "").trim().slice(0, 180);
    const color = String(body.color || "#d4547e").slice(0, 20);
    const drawingDataUrl = String(body.drawing_data_url || "");

    if (!authorName) {
      return NextResponse.json({ error: "Name is required." }, { status: 400 });
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        {
          error:
            "Supabase is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local to persist visitor pins.",
        },
        { status: 503 }
      );
    }

    const supabase = getAdminSupabase() || getPublicSupabase();
    if (!supabase) {
      return NextResponse.json({ error: "Supabase client unavailable." }, { status: 500 });
    }

    let drawingUrl = "";
    if (drawingDataUrl.startsWith("data:image/png;base64,")) {
      const base64 = drawingDataUrl.replace(/^data:image\/png;base64,/, "");
      const buffer = Buffer.from(base64, "base64");
      const filename = `pin-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.png`;

      const { error: uploadErr } = await supabase.storage
        .from("drawings")
        .upload(filename, buffer, {
          contentType: "image/png",
          upsert: false,
        });

      if (!uploadErr) {
        const { data: pub } = supabase.storage.from("drawings").getPublicUrl(filename);
        drawingUrl = pub.publicUrl;
      } else {
        // Fallback to storing compressed data URL if bucket policy wasn't created yet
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
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ pin: data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
