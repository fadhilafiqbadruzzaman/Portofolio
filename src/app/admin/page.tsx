import React from "react";
import { isAdminAuthenticated } from "@/lib/auth";
import { getPortfolioBundle } from "@/lib/data";
import { readLocalStore } from "@/lib/local-store";
import { getAdminSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { ContactMessage } from "@/types/portfolio";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authed = await isAdminAuthenticated();

  if (!authed) {
    return <AdminDashboardClient initialAuthenticated={false} initialData={null} />;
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
  } else {
    messages = readLocalStore().contact_messages;
  }

  return (
    <AdminDashboardClient
      initialAuthenticated={true}
      initialData={{
        settings: bundle.settings,
        experiences: bundle.experiences,
        skills: bundle.skills,
        projects: bundle.projects,
        achievements: bundle.achievements,
        stickers: bundle.stickers,
        blogPosts: bundle.blogPosts,
        boardPins: bundle.boardPins,
        messages,
        supabaseConnected: bundle.supabaseConnected,
      }}
    />
  );
}
