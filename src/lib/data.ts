import {
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_BLOG_POSTS,
  DEFAULT_BOARD_PINS,
  DEFAULT_EXPERIENCES,
  DEFAULT_PROJECTS,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_SKILLS,
  DEFAULT_STICKERS,
} from "@/lib/default-data";
import { getAdminSupabase, getPublicSupabase, isSupabaseConfigured } from "@/lib/supabase";
import {
  AchievementItem,
  BlogPost,
  BoardPin,
  ExperienceItem,
  PortfolioBundle,
  ProjectItem,
  SiteSettings,
  SkillItem,
  StickerItem,
} from "@/types/portfolio";

export async function getPortfolioBundle(includeUnpublishedBlog = false): Promise<PortfolioBundle> {
  const supabase = includeUnpublishedBlog ? getAdminSupabase() : getPublicSupabase();
  if (!supabase || !isSupabaseConfigured()) {
    return {
      settings: DEFAULT_SITE_SETTINGS,
      experiences: DEFAULT_EXPERIENCES,
      skills: DEFAULT_SKILLS,
      projects: DEFAULT_PROJECTS,
      achievements: DEFAULT_ACHIEVEMENTS,
      stickers: DEFAULT_STICKERS,
      blogPosts: DEFAULT_BLOG_POSTS,
      boardPins: DEFAULT_BOARD_PINS,
      supabaseConnected: false,
    };
  }

  try {
    const [
      settingsRes,
      expRes,
      skillRes,
      projRes,
      achRes,
      stickerRes,
      blogRes,
      pinRes,
    ] = await Promise.all([
      supabase.from("site_settings").select("data").eq("id", 1).maybeSingle(),
      supabase.from("experiences").select("*").order("sort_order", { ascending: true }),
      supabase.from("skills").select("*").order("sort_order", { ascending: true }),
      supabase.from("projects").select("*").order("sort_order", { ascending: true }),
      supabase.from("achievements").select("*").order("sort_order", { ascending: true }),
      supabase.from("stickers").select("*").order("sort_order", { ascending: true }),
      includeUnpublishedBlog
        ? supabase.from("blog_posts").select("*").order("published_at", { ascending: false })
        : supabase
            .from("blog_posts")
            .select("*")
            .eq("published", true)
            .order("published_at", { ascending: false }),
      supabase.from("board_pins").select("*").order("created_at", { ascending: false }).limit(50),
    ]);

    const rawSettings = settingsRes.data?.data as Partial<SiteSettings> | undefined;
    const settings: SiteSettings = rawSettings
      ? { ...DEFAULT_SITE_SETTINGS, ...rawSettings }
      : DEFAULT_SITE_SETTINGS;

    const experiences =
      expRes.data && expRes.data.length > 0
        ? (expRes.data as ExperienceItem[])
        : DEFAULT_EXPERIENCES;
    const skills =
      skillRes.data && skillRes.data.length > 0 ? (skillRes.data as SkillItem[]) : DEFAULT_SKILLS;
    const projects =
      projRes.data && projRes.data.length > 0
        ? (projRes.data as ProjectItem[])
        : DEFAULT_PROJECTS;
    const achievements =
      achRes.data && achRes.data.length > 0
        ? (achRes.data as AchievementItem[])
        : DEFAULT_ACHIEVEMENTS;
    const stickers =
      stickerRes.data && stickerRes.data.length > 0
        ? (stickerRes.data as StickerItem[])
        : DEFAULT_STICKERS;
    const blogPosts =
      blogRes.data && blogRes.data.length > 0 ? (blogRes.data as BlogPost[]) : DEFAULT_BLOG_POSTS;
    const boardPins =
      pinRes.data && pinRes.data.length > 0 ? (pinRes.data as BoardPin[]) : DEFAULT_BOARD_PINS;

    return {
      settings,
      experiences,
      skills,
      projects,
      achievements,
      stickers,
      blogPosts,
      boardPins,
      supabaseConnected: !settingsRes.error,
    };
  } catch {
    return {
      settings: DEFAULT_SITE_SETTINGS,
      experiences: DEFAULT_EXPERIENCES,
      skills: DEFAULT_SKILLS,
      projects: DEFAULT_PROJECTS,
      achievements: DEFAULT_ACHIEVEMENTS,
      stickers: DEFAULT_STICKERS,
      blogPosts: DEFAULT_BLOG_POSTS,
      boardPins: DEFAULT_BOARD_PINS,
      supabaseConnected: false,
    };
  }
}

export async function getProjectBySlug(slug: string): Promise<ProjectItem | null> {
  const bundle = await getPortfolioBundle();
  return bundle.projects.find((p) => p.slug === slug) ?? null;
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  const bundle = await getPortfolioBundle();
  return bundle.blogPosts.find((b) => b.slug === slug) ?? null;
}
