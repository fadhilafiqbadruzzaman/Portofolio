import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { DEFAULT_SITE_SETTINGS } from "@/lib/default-data";
import { readLocalStore, writeLocalStore } from "@/lib/local-store";
import { sanitizeSafeUrl, stripControlChars, verifySameOrigin } from "@/lib/security";
import { getAdminSupabase, isSupabaseAdminConfigured } from "@/lib/supabase";

const ALLOWED_SETTINGS_KEYS = new Set(Object.keys(DEFAULT_SITE_SETTINGS));
const URL_SETTINGS_KEYS = new Set(["cv_url", "booking_url", "social_github", "social_linkedin"]);

export async function PUT(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const raw = (await req.json()) as unknown;
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return NextResponse.json({ error: "Invalid settings payload." }, { status: 400 });
    }

    const sanitized: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(raw as Record<string, unknown>)) {
      if (!ALLOWED_SETTINGS_KEYS.has(key)) continue;
      if (URL_SETTINGS_KEYS.has(key)) {
        sanitized[key] = sanitizeSafeUrl(val);
      } else if (typeof val === "string") {
        sanitized[key] = stripControlChars(val);
      } else {
        sanitized[key] = val;
      }
    }

    if (!isSupabaseAdminConfigured()) {
      const store = readLocalStore();
      store.settings = { ...store.settings, ...sanitized };
      writeLocalStore(store);
      return NextResponse.json({ ok: true, local: true });
    }

    const supabase = getAdminSupabase();
    if (!supabase) {
      return NextResponse.json({ error: "Supabase admin client unavailable." }, { status: 500 });
    }

    const { error } = await supabase
      .from("site_settings")
      .upsert(
        { id: 1, data: sanitized, updated_at: new Date().toISOString() },
        { onConflict: "id" }
      );

    if (error) {
      console.error("[admin/settings PUT]", error.message);
      return NextResponse.json({ error: "Gagal menyimpan pengaturan." }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid settings payload." }, { status: 400 });
  }
}
