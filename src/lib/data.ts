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
import { readLocalStore } from "@/lib/local-store";
import { sanitizeSafeUrl } from "@/lib/security";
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

const LEGACY_PINK_HEX = new Set([
  "#d4547e",
  "#e07a9c",
  "#a83d62",
  "#f0adc3",
  "#b83260",
  "#fdf0f4",
  "#f9d8e3",
]);

/** Maps legacy pink accent hex codes persisted in DB/store to maroon. */
export function normalizeAccentColor(color: string | undefined, maroon = "#9e1b1b"): string {
  const raw = (color || "").trim();
  if (!raw) return maroon;
  return LEGACY_PINK_HEX.has(raw.toLowerCase()) ? maroon : raw;
}

function normalizeBundleColors(bundle: PortfolioBundle): PortfolioBundle {
  return {
    ...bundle,
    settings: {
      ...bundle.settings,
      cv_url: sanitizeSafeUrl(bundle.settings.cv_url) || "/cv.pdf",
      booking_url: sanitizeSafeUrl(bundle.settings.booking_url),
      social_github: sanitizeSafeUrl(bundle.settings.social_github),
      social_linkedin: sanitizeSafeUrl(bundle.settings.social_linkedin),
      kpis: (bundle.settings.kpis || []).map((k) => ({
        ...k,
        color: normalizeAccentColor(k.color),
      })),
    },
    experiences: bundle.experiences.map((e) => ({
      ...e,
      color: normalizeAccentColor(e.color),
    })),
    skills: bundle.skills.map((s) => ({
      ...s,
      color: normalizeAccentColor(s.color),
    })),
    projects: bundle.projects.map((p) => ({
      ...p,
      icon_url: sanitizeSafeUrl(p.icon_url),
      screenshots: (p.screenshots || []).map((u) => sanitizeSafeUrl(u)).filter(Boolean),
      links: {
        github: sanitizeSafeUrl(p.links?.github) || undefined,
        live: sanitizeSafeUrl(p.links?.live) || undefined,
        appstore: sanitizeSafeUrl(p.links?.appstore) || undefined,
        playstore: sanitizeSafeUrl(p.links?.playstore) || undefined,
        microsoft: sanitizeSafeUrl(p.links?.microsoft) || undefined,
      },
      accent_color: normalizeAccentColor(p.accent_color),
    })),
    achievements: bundle.achievements.map((a) => ({
      ...a,
      color: normalizeAccentColor(a.color),
    })),
    stickers: bundle.stickers.map((st) => ({
      ...st,
      image_url: sanitizeSafeUrl(st.image_url),
    })),
    blogPosts: bundle.blogPosts.map((b) => ({
      ...b,
      cover_url: sanitizeSafeUrl(b.cover_url),
    })),
    boardPins: bundle.boardPins.map((pin) => ({
      ...pin,
      avatar_url: sanitizeSafeUrl(pin.avatar_url),
      drawing_url: sanitizeSafeUrl(pin.drawing_url, { allowPngDataUrl: true }),
      color: normalizeAccentColor(pin.color, "#550000"),
    })),
  };
}

function readLocalBundle(includeUnpublishedBlog: boolean): PortfolioBundle {
  const local = readLocalStore();
  return normalizeBundleColors({
    settings: local.settings,
    experiences: [...local.experiences].sort((a, b) => a.sort_order - b.sort_order),
    skills: [...local.skills].sort((a, b) => a.sort_order - b.sort_order),
    projects: [...local.projects].sort((a, b) => a.sort_order - b.sort_order),
    achievements: [...local.achievements].sort((a, b) => a.sort_order - b.sort_order),
    stickers: [...local.stickers].sort((a, b) => a.sort_order - b.sort_order),
    blogPosts: includeUnpublishedBlog
      ? local.blog_posts
      : local.blog_posts.filter((p) => p.published),
    boardPins: local.board_pins,
    supabaseConnected: false,
  });
}

export async function getPortfolioBundle(includeUnpublishedBlog = false): Promise<PortfolioBundle> {
  const supabase = includeUnpublishedBlog ? getAdminSupabase() : getPublicSupabase();
  if (!supabase || !isSupabaseConfigured()) {
    return readLocalBundle(includeUnpublishedBlog);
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

    return normalizeBundleColors({
      settings,
      experiences,
      skills,
      projects,
      achievements,
      stickers,
      blogPosts,
      boardPins,
      supabaseConnected: !settingsRes.error,
    });
  } catch {
    return readLocalBundle(includeUnpublishedBlog);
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
