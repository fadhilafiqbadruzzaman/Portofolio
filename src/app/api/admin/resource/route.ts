import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getAdminSupabase, isSupabaseConfigured } from "@/lib/supabase";

const ALLOWED_TABLES = new Set([
  "experiences",
  "skills",
  "projects",
  "achievements",
  "stickers",
  "blog_posts",
  "board_pins",
  "contact_messages",
]);

function validateTable(table: unknown): string | null {
  if (typeof table !== "string" || !ALLOWED_TABLES.has(table)) return null;
  return table;
}

export async function POST(req: NextRequest) {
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

  const body = await req.json();
  const table = validateTable(body.table);
  if (!table || !body.record || typeof body.record !== "object") {
    return NextResponse.json({ error: "Invalid table or record." }, { status: 400 });
  }

  const cleanRecord = { ...body.record };
  if (typeof cleanRecord.id === "string" && !/^[0-9a-f-]{36}$/i.test(cleanRecord.id)) {
    delete cleanRecord.id;
  }

  const { data, error } = await supabase.from(table).insert(cleanRecord).select().single();
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ record: data }, { status: 201 });
}

export async function PUT(req: NextRequest) {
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

  const body = await req.json();
  const table = validateTable(body.table);
  const id = String(body.id || "");
  if (!table || !id || !body.record || typeof body.record !== "object") {
    return NextResponse.json({ error: "Invalid table, id, or record." }, { status: 400 });
  }

  const cleanRecord = { ...body.record };
  delete cleanRecord.id;
  delete cleanRecord.created_at;

  const { data, error } = await supabase
    .from(table)
    .update(cleanRecord)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ record: data });
}

export async function DELETE(req: NextRequest) {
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

  const body = await req.json();
  const table = validateTable(body.table);
  const id = String(body.id || "");
  if (!table || !id) {
    return NextResponse.json({ error: "Invalid table or id." }, { status: 400 });
  }

  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
