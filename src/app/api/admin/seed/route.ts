import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_BLOG_POSTS,
  DEFAULT_EXPERIENCES,
  DEFAULT_PROJECTS,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_SKILLS,
  DEFAULT_STICKERS,
} from "@/lib/default-data";
import { verifySameOrigin } from "@/lib/security";
import { getAdminSupabase, isSupabaseConfigured } from "@/lib/supabase";

function stripLocalIds<T extends { id?: string }>(items: T[]): Omit<T, "id">[] {
  return items.map((item) => {
    const rest = { ...item };
    delete rest.id;
    return rest;
  });
}

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase belum dikonfigurasi di .env.local." },
      { status: 503 }
    );
  }

  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase unavailable." }, { status: 500 });
  }

  try {
    await supabase
      .from("site_settings")
      .upsert(
        { id: 1, data: DEFAULT_SITE_SETTINGS, updated_at: new Date().toISOString() },
        { onConflict: "id" }
      );

    const tables: Array<{ name: string; rows: Record<string, unknown>[] }> = [
      { name: "experiences", rows: stripLocalIds(DEFAULT_EXPERIENCES) },
      { name: "skills", rows: stripLocalIds(DEFAULT_SKILLS) },
      { name: "projects", rows: stripLocalIds(DEFAULT_PROJECTS) },
      { name: "achievements", rows: stripLocalIds(DEFAULT_ACHIEVEMENTS) },
      { name: "stickers", rows: stripLocalIds(DEFAULT_STICKERS) },
      { name: "blog_posts", rows: stripLocalIds(DEFAULT_BLOG_POSTS) },
    ];

    for (const t of tables) {
      const { count } = await supabase
        .from(t.name)
        .select("*", { count: "exact", head: true });
      if (!count || count === 0) {
        const { error } = await supabase.from(t.name).insert(t.rows);
        if (error) {
          console.error(`[admin/seed POST ${t.name}]`, error.message);
          return NextResponse.json({ error: `Gagal seed tabel ${t.name}.` }, { status: 500 });
        }
      }
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Seed failed." }, { status: 500 });
  }
}
