import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  deleteLocalRecord,
  insertLocalRecord,
  LocalTableKey,
  updateLocalRecord,
} from "@/lib/local-store";
import { isValidUuid, stripControlChars, verifySameOrigin } from "@/lib/security";
import { getAdminSupabase, isSupabaseAdminConfigured } from "@/lib/supabase";

const ALLOWED_TABLES = new Set<LocalTableKey>([
  "experiences",
  "skills",
  "projects",
  "achievements",
  "stickers",
  "blog_posts",
  "board_pins",
  "contact_messages",
]);

const ALLOWED_COLUMNS: Record<LocalTableKey, Set<string>> = {
  experiences: new Set([
    "sort_order",
    "period",
    "role_en",
    "role_id",
    "company",
    "location",
    "description_en",
    "description_id",
    "icon",
    "color",
  ]),
  skills: new Set(["sort_order", "name", "category", "icon_key", "color"]),
  projects: new Set([
    "sort_order",
    "slug",
    "title",
    "category_en",
    "category_id",
    "period",
    "summary_en",
    "summary_id",
    "description_en",
    "description_id",
    "icon_url",
    "screenshots",
    "tech_stack",
    "features_en",
    "features_id",
    "metrics",
    "links",
    "accent_color",
    "featured",
  ]),
  achievements: new Set([
    "sort_order",
    "title_en",
    "title_id",
    "issuer",
    "date_label",
    "description_en",
    "description_id",
    "icon",
    "color",
    "has_particles",
  ]),
  stickers: new Set([
    "sort_order",
    "label",
    "kind",
    "image_url",
    "quote_text",
    "x_percent",
    "y_percent",
    "rotation",
  ]),
  blog_posts: new Set([
    "slug",
    "title_en",
    "title_id",
    "excerpt_en",
    "excerpt_id",
    "content_en",
    "content_id",
    "cover_url",
    "tags",
    "featured",
    "published",
    "published_at",
    "reading_minutes",
  ]),
  board_pins: new Set([
    "author_name",
    "author_handle",
    "avatar_url",
    "drawing_url",
    "note",
    "color",
  ]),
  contact_messages: new Set(["name", "email", "topic", "mode", "message", "is_read"]),
};

function validateTable(table: unknown): LocalTableKey | null {
  if (typeof table !== "string" || !ALLOWED_TABLES.has(table as LocalTableKey)) return null;
  return table as LocalTableKey;
}

function sanitizeRecord(
  table: LocalTableKey,
  raw: Record<string, unknown>
): Record<string, unknown> {
  const allowed = ALLOWED_COLUMNS[table];
  const clean: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(raw)) {
    if (!allowed.has(key)) continue;
    clean[key] = typeof val === "string" ? stripControlChars(val) : val;
  }
  return clean;
}

function isSafeRecordId(id: unknown, useUuidOnly: boolean): id is string {
  if (typeof id !== "string") return false;
  if (useUuidOnly) return isValidUuid(id);
  return /^[a-z0-9_-]{1,64}$/i.test(id);
}

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const table = validateTable(body.table);
  if (!table || !body.record || typeof body.record !== "object" || Array.isArray(body.record)) {
    return NextResponse.json({ error: "Invalid table or record." }, { status: 400 });
  }

  const cleanRecord = sanitizeRecord(table, body.record as Record<string, unknown>);
  if (Object.keys(cleanRecord).length === 0) {
    return NextResponse.json({ error: "No valid fields provided." }, { status: 400 });
  }

  if (!isSupabaseAdminConfigured()) {
    const record = insertLocalRecord(table, cleanRecord);
    return NextResponse.json({ record, local: true }, { status: 201 });
  }

  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase unavailable." }, { status: 500 });
  }

  const { data, error } = await supabase.from(table).insert(cleanRecord).select().single();
  if (error) {
    console.error(`[admin/resource POST ${table}]`, error.message);
    return NextResponse.json({ error: "Gagal menyimpan data." }, { status: 500 });
  }
  return NextResponse.json({ record: data }, { status: 201 });
}

export async function PUT(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const table = validateTable(body.table);
  const useSupabase = isSupabaseAdminConfigured();
  if (
    !table ||
    !isSafeRecordId(body.id, useSupabase) ||
    !body.record ||
    typeof body.record !== "object" ||
    Array.isArray(body.record)
  ) {
    return NextResponse.json({ error: "Invalid table, id, or record." }, { status: 400 });
  }

  const cleanRecord = sanitizeRecord(table, body.record as Record<string, unknown>);
  if (Object.keys(cleanRecord).length === 0) {
    return NextResponse.json({ error: "No valid fields provided." }, { status: 400 });
  }

  if (!useSupabase) {
    const record = updateLocalRecord(table, body.id, cleanRecord);
    if (!record) return NextResponse.json({ error: "Record not found." }, { status: 404 });
    return NextResponse.json({ record, local: true });
  }

  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase unavailable." }, { status: 500 });
  }

  const { data, error } = await supabase
    .from(table)
    .update(cleanRecord)
    .eq("id", body.id)
    .select()
    .single();

  if (error) {
    console.error(`[admin/resource PUT ${table}]`, error.message);
    return NextResponse.json({ error: "Gagal memperbarui data." }, { status: 500 });
  }
  return NextResponse.json({ record: data });
}

export async function DELETE(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const table = validateTable(body.table);
  const useSupabase = isSupabaseAdminConfigured();
  if (!table || !isSafeRecordId(body.id, useSupabase)) {
    return NextResponse.json({ error: "Invalid table or id." }, { status: 400 });
  }

  if (!useSupabase) {
    deleteLocalRecord(table, body.id);
    return NextResponse.json({ ok: true, local: true });
  }

  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase unavailable." }, { status: 500 });
  }

  const { error } = await supabase.from(table).delete().eq("id", body.id);
  if (error) {
    console.error(`[admin/resource DELETE ${table}]`, error.message);
    return NextResponse.json({ error: "Gagal menghapus data." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
