import crypto from "crypto";
import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { detectSafeFileKind, verifySameOrigin } from "@/lib/security";
import { getAdminSupabase, isSupabaseAdminConfigured } from "@/lib/supabase";

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const rawFolder = String(formData.get("folder") || "uploads").replace(/[^a-z0-9-_]/gi, "");
    const folder = rawFolder || "uploads";

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "File is required." }, { status: 400 });
    }
    if (file.size === 0 || file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        { error: "Ukuran file maksimal 5 MB." },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const ext = file.name.split(".").pop()?.replace(/[^a-z0-9]/gi, "") || "";
    const detected = detectSafeFileKind(buffer, ext, file.type);

    if (!detected.valid) {
      return NextResponse.json(
        { error: "Tipe file tidak diizinkan. Hanya PNG, JPG, WEBP, GIF, atau PDF." },
        { status: 400 }
      );
    }

    const filename = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}.${detected.safeExt}`;

    if (!isSupabaseAdminConfigured()) {
      const baseUploadsDir = path.resolve(process.cwd(), "public", "uploads");
      const targetDir = path.resolve(baseUploadsDir, folder);
      if (!targetDir.startsWith(baseUploadsDir + path.sep)) {
        return NextResponse.json({ error: "Invalid folder path." }, { status: 400 });
      }
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, filename), buffer);
      return NextResponse.json({ url: `/uploads/${folder}/${filename}`, local: true });
    }

    const supabase = getAdminSupabase();
    if (!supabase) {
      return NextResponse.json({ error: "Supabase unavailable." }, { status: 500 });
    }

    const storagePath = `${folder}/${filename}`;
    const { error } = await supabase.storage
      .from("portfolio-assets")
      .upload(storagePath, buffer, {
        contentType: detected.contentType,
        upsert: false,
      });

    if (error) {
      console.error("[admin/upload POST]", error.message);
      return NextResponse.json({ error: "Upload gagal." }, { status: 500 });
    }

    const { data } = supabase.storage.from("portfolio-assets").getPublicUrl(storagePath);
    return NextResponse.json({ url: data.publicUrl });
  } catch {
    return NextResponse.json({ error: "Upload failed." }, { status: 500 });
  }
}
