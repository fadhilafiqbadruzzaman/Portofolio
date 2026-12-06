import fs from "fs";
import path from "path";
import crypto from "crypto";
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
import {
  AchievementItem,
  BlogPost,
  BoardPin,
  ContactMessage,
  ExperienceItem,
  ProjectItem,
  SiteSettings,
  SkillItem,
  StickerItem,
} from "@/types/portfolio";

export interface LocalStoreShape {
  settings: SiteSettings;
  experiences: ExperienceItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  stickers: StickerItem[];
  blog_posts: BlogPost[];
  board_pins: BoardPin[];
  contact_messages: ContactMessage[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "local-store.json");

function getInitialStore(): LocalStoreShape {
  return {
    settings: DEFAULT_SITE_SETTINGS,
    experiences: DEFAULT_EXPERIENCES,
    skills: DEFAULT_SKILLS,
    projects: DEFAULT_PROJECTS,
    achievements: DEFAULT_ACHIEVEMENTS,
    stickers: DEFAULT_STICKERS,
    blog_posts: DEFAULT_BLOG_POSTS,
    board_pins: DEFAULT_BOARD_PINS,
    contact_messages: [],
  };
}

export function readLocalStore(): LocalStoreShape {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      return getInitialStore();
    }
    const raw = fs.readFileSync(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<LocalStoreShape>;
    const init = getInitialStore();
    return {
      settings: parsed.settings ? { ...init.settings, ...parsed.settings } : init.settings,
      experiences: parsed.experiences ?? init.experiences,
      skills: parsed.skills ?? init.skills,
      projects: parsed.projects ?? init.projects,
      achievements: parsed.achievements ?? init.achievements,
      stickers: parsed.stickers ?? init.stickers,
      blog_posts: parsed.blog_posts ?? init.blog_posts,
      board_pins: parsed.board_pins ?? init.board_pins,
      contact_messages: parsed.contact_messages ?? init.contact_messages,
    };
  } catch {
    return getInitialStore();
  }
}

export function writeLocalStore(next: LocalStoreShape): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(STORE_PATH, JSON.stringify(next, null, 2), "utf-8");
}

export type LocalTableKey =
  | "experiences"
  | "skills"
  | "projects"
  | "achievements"
  | "stickers"
  | "blog_posts"
  | "board_pins"
  | "contact_messages";

export function insertLocalRecord(table: LocalTableKey, record: Record<string, unknown>) {
  const store = readLocalStore();
  const created = {
    ...record,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
  };
  const list = store[table] as unknown as Record<string, unknown>[];
  store[table] = [created, ...list] as never;
  writeLocalStore(store);
  return created;
}

export function updateLocalRecord(
  table: LocalTableKey,
  id: string,
  record: Record<string, unknown>
) {
  const store = readLocalStore();
  const list = store[table] as unknown as Array<Record<string, unknown> & { id: string }>;
  let updated: Record<string, unknown> | null = null;
  store[table] = list.map((item) => {
    if (item.id === id) {
      updated = { ...item, ...record, id };
      return updated;
    }
    return item;
  }) as never;
  writeLocalStore(store);
  return updated;
}

export function deleteLocalRecord(table: LocalTableKey, id: string): boolean {
  const store = readLocalStore();
  const list = store[table] as unknown as Array<{ id: string }>;
  const filtered = list.filter((item) => item.id !== id);
  if (filtered.length === list.length) return false;
  store[table] = filtered as never;
  writeLocalStore(store);
  return true;
}
