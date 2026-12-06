-- ============================================================
-- Portfolio Dynamic Schema for Supabase (PostgreSQL + Storage)
-- Jalankan SQL ini di Supabase Dashboard -> SQL Editor
-- ============================================================

create extension if not exists "pgcrypto";

-- 1. Global Site Settings (single row id = 1)
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 2. Experiences Timeline
create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  sort_order integer not null default 0,
  period text not null,
  role_en text not null,
  role_id text not null,
  company text not null,
  location text not null default '',
  description_en text not null default '',
  description_id text not null default '',
  icon text not null default 'code',
  color text not null default '#550000',
  created_at timestamptz not null default now()
);

-- 3. Skills Grid
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  sort_order integer not null default 0,
  name text not null,
  category text not null default 'General',
  icon_key text not null default 'code',
  color text not null default '#550000',
  created_at timestamptz not null default now()
);

-- 4. Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  sort_order integer not null default 0,
  slug text unique not null,
  title text not null,
  category_en text not null default 'Web & Mobile',
  category_id text not null default 'Web & Mobile',
  period text not null default '2026',
  summary_en text not null default '',
  summary_id text not null default '',
  description_en text not null default '',
  description_id text not null default '',
  icon_url text not null default '',
  screenshots jsonb not null default '[]'::jsonb,
  tech_stack jsonb not null default '[]'::jsonb,
  features_en jsonb not null default '[]'::jsonb,
  features_id jsonb not null default '[]'::jsonb,
  metrics jsonb not null default '[]'::jsonb,
  links jsonb not null default '{}'::jsonb,
  accent_color text not null default '#550000',
  featured boolean not null default true,
  created_at timestamptz not null default now()
);

-- 5. Achievements
create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  sort_order integer not null default 0,
  title_en text not null,
  title_id text not null,
  issuer text not null,
  date_label text not null,
  description_en text not null default '',
  description_id text not null default '',
  icon text not null default 'trophy',
  color text not null default '#f59e0b',
  has_particles boolean not null default false,
  created_at timestamptz not null default now()
);

-- 6. Misc Stickers
create table if not exists public.stickers (
  id uuid primary key default gen_random_uuid(),
  sort_order integer not null default 0,
  label text not null,
  kind text not null default 'badge', -- 'image' | 'badge' | 'quote'
  image_url text not null default '',
  quote_text text not null default '',
  x_percent integer not null default 20,
  y_percent integer not null default 20,
  rotation integer not null default 0,
  created_at timestamptz not null default now()
);

-- 7. Blog Posts
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title_en text not null,
  title_id text not null,
  excerpt_en text not null default '',
  excerpt_id text not null default '',
  content_en text not null default '',
  content_id text not null default '',
  cover_url text not null default '',
  tags jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  published boolean not null default true,
  published_at timestamptz not null default now(),
  reading_minutes integer not null default 4,
  created_at timestamptz not null default now()
);

-- 8. Visitor Wall Pins
create table if not exists public.board_pins (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  author_handle text not null default '',
  avatar_url text not null default '',
  drawing_url text not null,
  note text not null default '',
  color text not null default '#550000',
  created_at timestamptz not null default now()
);

-- 9. Contact Messages
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  topic text not null default 'General',
  mode text not null default 'message',
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- ============================================================
-- Row Level Security (RLS)
-- ============================================================
alter table public.site_settings enable row level security;
alter table public.experiences enable row level security;
alter table public.skills enable row level security;
alter table public.projects enable row level security;
alter table public.achievements enable row level security;
alter table public.stickers enable row level security;
alter table public.blog_posts enable row level security;
alter table public.board_pins enable row level security;
alter table public.contact_messages enable row level security;

-- Public Read Policies
drop policy if exists "Public read site_settings" on public.site_settings;
create policy "Public read site_settings" on public.site_settings for select using (true);
drop policy if exists "Public read experiences" on public.experiences;
create policy "Public read experiences" on public.experiences for select using (true);
drop policy if exists "Public read skills" on public.skills;
create policy "Public read skills" on public.skills for select using (true);
drop policy if exists "Public read projects" on public.projects;
create policy "Public read projects" on public.projects for select using (true);
drop policy if exists "Public read achievements" on public.achievements;
create policy "Public read achievements" on public.achievements for select using (true);
drop policy if exists "Public read stickers" on public.stickers;
create policy "Public read stickers" on public.stickers for select using (true);
drop policy if exists "Public read published blog_posts" on public.blog_posts;
create policy "Public read published blog_posts" on public.blog_posts for select using (published = true);
drop policy if exists "Public read board_pins" on public.board_pins;
create policy "Public read board_pins" on public.board_pins for select using (true);

-- Public Insert Policies for interactive visitor features (The Wall & Contact)
drop policy if exists "Public insert board_pins" on public.board_pins;
create policy "Public insert board_pins" on public.board_pins for insert with check (true);
drop policy if exists "Public insert contact_messages" on public.contact_messages;
create policy "Public insert contact_messages" on public.contact_messages for insert with check (true);

-- Note: Admin mutations use SUPABASE_SERVICE_ROLE_KEY on Next.js server routes
-- which safely bypasses RLS after verifying the Admin Session cookie.

-- ============================================================
-- Storage Buckets
-- ============================================================
insert into storage.buckets (id, name, public)
values ('portfolio-assets', 'portfolio-assets', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('drawings', 'drawings', true)
on conflict (id) do nothing;

-- Public read access for storage buckets
drop policy if exists "Public read portfolio-assets" on storage.objects;
create policy "Public read portfolio-assets" on storage.objects
  for select using (bucket_id = 'portfolio-assets');

drop policy if exists "Public read drawings" on storage.objects;
create policy "Public read drawings" on storage.objects
  for select using (bucket_id = 'drawings');

drop policy if exists "Public upload drawings" on storage.objects;
create policy "Public upload drawings" on storage.objects
  for insert with check (bucket_id = 'drawings');
