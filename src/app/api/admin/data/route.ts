import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getPortfolioBundle } from "@/lib/data";
import { getAdminSupabase, isSupabaseAdminConfigured, isSupabaseConfigured } from "@/lib/supabase";
import { ContactMessage } from "@/types/portfolio";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const bundle = await getPortfolioBundle(true);
  let messages: ContactMessage[] = [];

  const supabase = getAdminSupabase();
  if (supabase && isSupabaseConfigured()) {
    const { data } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });
    messages = (data as ContactMessage[]) || [];
  }

  return NextResponse.json({
    ...bundle,
    messages,
    supabaseAdminConfigured: isSupabaseAdminConfigured(),
  });
}
