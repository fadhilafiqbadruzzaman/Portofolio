export type Locale = "en" | "id";

export interface KpiStat {
  value: string;
  label_en: string;
  label_id: string;
  color: string;
}

export interface SiteSettings {
  brand_monogram: string;
  hero_eyebrow_en: string;
  hero_eyebrow_id: string;
  hero_name: string;
  hero_subtitle_en: string;
  hero_subtitle_id: string;
  marquee_top_en: string[];
  marquee_top_id: string[];
  marquee_bottom_en: string[];
  marquee_bottom_id: string[];

  about_full_name: string;
  about_role_en: string;
  about_role_id: string;
  about_bio_en: string;
  about_bio_id: string;
  globe_title_en: string;
  globe_title_id: string;
  globe_subtitle_en: string;
  globe_subtitle_id: string;
  globe_lat: number;
  globe_lng: number;

  edu_school: string;
  edu_degree_en: string;
  edu_degree_id: string;
  edu_badge_en: string;
  edu_badge_id: string;
  edu_period: string;

  available_for_work: boolean;
  available_badge_en: string;
  available_badge_id: string;
  available_eyebrow_en: string;
  available_eyebrow_id: string;
  available_heading_prefix_en: string;
  available_heading_accent_en: string;
  available_heading_prefix_id: string;
  available_heading_accent_id: string;
  cv_url: string;

  quote_text_en: string;
  quote_text_id: string;
  quote_author: string;

  kpis: KpiStat[];

  github_username: string;
  misc_link_text_en: string;
  misc_link_text_id: string;

  cta_eyebrow_en: string;
  cta_eyebrow_id: string;
  cta_title_prefix_en: string;
  cta_title_accent_en: string;
  cta_title_prefix_id: string;
  cta_title_accent_id: string;
  cta_subtitle_en: string;
  cta_subtitle_id: string;
  cta_availability_en: string;
  cta_availability_id: string;

  footer_quote_en: string;
  footer_quote_id: string;
  copyright_name: string;

  social_github: string;
  social_linkedin: string;
  social_email: string;
  booking_url: string;
}

export interface ExperienceItem {
  id: string;
  sort_order: number;
  period: string;
  role_en: string;
  role_id: string;
  company: string;
  location: string;
  description_en: string;
  description_id: string;
  icon: "code" | "book" | "smartphone" | "globe" | "briefcase";
  color: string;
}

export interface SkillItem {
  id: string;
  sort_order: number;
  name: string;
  category: string;
  icon_key: string;
  color: string;
}

export interface ProjectMetric {
  label_en: string;
  label_id: string;
  value: string;
}

export interface ProjectLinks {
  github?: string;
  live?: string;
  appstore?: string;
  playstore?: string;
  microsoft?: string;
}

export interface ProjectItem {
  id: string;
  sort_order: number;
  slug: string;
  title: string;
  category_en: string;
  category_id: string;
  period: string;
  summary_en: string;
  summary_id: string;
  description_en: string;
  description_id: string;
  icon_url: string;
  screenshots: string[];
  tech_stack: string[];
  features_en: string[];
  features_id: string[];
  metrics: ProjectMetric[];
  links: ProjectLinks;
  accent_color: string;
  featured: boolean;
}

export interface AchievementItem {
  id: string;
  sort_order: number;
  title_en: string;
  title_id: string;
  issuer: string;
  date_label: string;
  description_en: string;
  description_id: string;
  icon: "trophy" | "lightbulb" | "rocket" | "medal" | "award";
  color: string;
  has_particles: boolean;
}

export interface StickerItem {
  id: string;
  sort_order: number;
  label: string;
  kind: "image" | "badge" | "quote";
  image_url: string;
  quote_text: string;
  x_percent: number;
  y_percent: number;
  rotation: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title_en: string;
  title_id: string;
  excerpt_en: string;
  excerpt_id: string;
  content_en: string;
  content_id: string;
  cover_url: string;
  tags: string[];
  featured: boolean;
  published: boolean;
  published_at: string;
  reading_minutes: number;
}

export interface BoardPin {
  id: string;
  author_name: string;
  author_handle: string;
  avatar_url: string;
  drawing_url: string;
  note: string;
  color: string;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  topic: string;
  mode: "message" | "call";
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface PortfolioBundle {
  settings: SiteSettings;
  experiences: ExperienceItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  stickers: StickerItem[];
  blogPosts: BlogPost[];
  boardPins: BoardPin[];
  supabaseConnected: boolean;
}
