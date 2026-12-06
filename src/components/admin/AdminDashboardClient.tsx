"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Cpu,
  Database,
  ExternalLink,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  Palette,
  Plus,
  RefreshCw,
  Settings,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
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
import { Field, TextAreaField, UploadButton } from "@/components/admin/AdminHelpers";

interface AdminInitialData {
  settings: SiteSettings;
  experiences: ExperienceItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  stickers: StickerItem[];
  blogPosts: BlogPost[];
  boardPins: BoardPin[];
  messages: ContactMessage[];
  supabaseConnected: boolean;
}

type TabKey =
  | "overview"
  | "settings"
  | "projects"
  | "experiences"
  | "skills"
  | "achievements"
  | "blog"
  | "stickers"
  | "wall"
  | "messages";

export function AdminDashboardClient({
  initialAuthenticated,
  initialData,
}: {
  initialAuthenticated: boolean;
  initialData: AdminInitialData | null;
}) {
  const [authed, setAuthed] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [loginErr, setLoginErr] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [data, setData] = useState<AdminInitialData | null>(initialData);
  const [tab, setTab] = useState<TabKey>("overview");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [toast, setToast] = useState<{ type: "ok" | "err"; msg: string } | null>(null);
  const [busy, setBusy] = useState(false);

  // Settings form state
  const [settingsForm, setSettingsForm] = useState<SiteSettings | null>(
    initialData?.settings || null
  );

  // Selected edit states
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [editingExp, setEditingExp] = useState<ExperienceItem | null>(null);
  const [editingSkill, setEditingSkill] = useState<SkillItem | null>(null);
  const [editingAch, setEditingAch] = useState<AchievementItem | null>(null);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [editingSticker, setEditingSticker] = useState<StickerItem | null>(null);

  const notify = (type: "ok" | "err", msg: string) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 4000);
  };

  const refreshData = async () => {
    setBusy(true);
    try {
      const res = await fetch("/api/admin/data");
      if (res.ok) {
        const json = await res.json();
        setData(json);
        setSettingsForm(json.settings);
      }
    } finally {
      setBusy(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginErr("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setLoginErr(json.error || "Login gagal.");
      } else {
        setAuthed(true);
        await refreshData();
      }
    } catch {
      setLoginErr("Gagal menghubungi server.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    setAuthed(false);
    setPassword("");
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settingsForm) return;
    setBusy(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settingsForm),
      });
      const json = await res.json();
      if (!res.ok) notify("err", json.error || "Gagal menyimpan.");
      else {
        notify("ok", "Pengaturan profil & teks depan berhasil disimpan!");
        await refreshData();
      }
    } finally {
      setBusy(false);
    }
  };

  const seedSupabase = async () => {
    setBusy(true);
    try {
      const res = await fetch("/api/admin/seed", { method: "POST" });
      const json = await res.json();
      if (!res.ok) notify("err", json.error || "Gagal seed data.");
      else {
        notify("ok", "Data awal berhasil dimasukkan ke Supabase!");
        await refreshData();
      }
    } finally {
      setBusy(false);
    }
  };

  const saveResource = async (
    table: string,
    record: Record<string, unknown>,
    existingId?: string,
    onDone?: () => void
  ) => {
    setBusy(true);
    try {
      const isLocalMode = !data?.supabaseConnected;
      const shouldUpdate = Boolean(
        existingId && (isLocalMode || /^[0-9a-f-]{36}$/i.test(existingId))
      );
      const res = await fetch("/api/admin/resource", {
        method: shouldUpdate ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(shouldUpdate ? { table, id: existingId, record } : { table, record }),
      });
      const json = await res.json();
      if (!res.ok) {
        notify("err", json.error || "Gagal menyimpan data.");
      } else {
        notify("ok", "Berhasil disimpan!");
        onDone?.();
        await refreshData();
      }
    } finally {
      setBusy(false);
    }
  };

  const deleteResource = async (table: string, id: string) => {
    if (data?.supabaseConnected && !/^[0-9a-f-]{36}$/i.test(id)) {
      notify("err", "Item ini adalah data contoh bawaan. Klik 'Seed Data Awal ke Supabase' dulu untuk menyimpannya.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/admin/resource", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ table, id }),
      });
      const json = await res.json();
      if (!res.ok) notify("err", json.error || "Gagal menghapus.");
      else {
        notify("ok", "Data berhasil dihapus.");
        await refreshData();
      }
    } finally {
      setBusy(false);
    }
  };

  // Login Screen
  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-[var(--color-bg)]">
        <div className="w-full max-w-md rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8 shadow-2xl">
          <div className="w-12 h-12 rounded-2xl bg-[#550000]/15 text-[var(--color-primary-text)] flex items-center justify-center mb-5">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-black text-[var(--color-text)]">Admin Panel</h1>
          <p className="mt-1 text-xs sm:text-sm text-[var(--color-text-secondary)]">
            Masuk untuk mengelola proyek, pengalaman, skills, blog, stiker, dan profil depan secara dinamis.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <Field
              label="Password Admin"
              type="password"
              value={password}
              onChange={setPassword}
              placeholder="••••••••"
            />
            {loginErr && <p className="text-xs text-rose-400">{loginErr}</p>}
            <button
              type="submit"
              disabled={loggingIn}
              className="w-full py-3 rounded-full text-sm font-semibold bg-[#550000] text-white hover:bg-[#750000] transition-colors disabled:opacity-60"
            >
              {loggingIn ? "Memeriksa..." : "Masuk ke Dashboard"}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-[var(--color-border)] flex items-center justify-between text-xs text-[var(--color-text-tertiary)]">
            <Link href="/en" className="hover:text-[var(--color-primary-text)]">
              ← Kembali ke Portofolio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navItems: Array<{ key: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { key: "overview", label: "Overview & Supabase", icon: LayoutDashboard },
    { key: "settings", label: "Profil & Teks Depan", icon: Settings },
    { key: "projects", label: "Proyek", icon: FolderKanban },
    { key: "experiences", label: "Pengalaman", icon: Briefcase },
    { key: "skills", label: "Skills", icon: Cpu },
    { key: "achievements", label: "Pencapaian", icon: Award },
    { key: "blog", label: "Blog", icon: BookOpen },
    { key: "stickers", label: "Stiker (Misc)", icon: Sparkles },
    { key: "wall", label: "Visitor Wall", icon: Palette },
    { key: "messages", label: "Kotak Masuk", icon: Inbox },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] flex flex-col lg:flex-row">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-2xl border text-xs sm:text-sm font-medium shadow-2xl flex items-center gap-2 ${
            toast.type === "ok"
              ? "bg-emerald-950/95 border-emerald-500/40 text-emerald-200"
              : "bg-rose-950/95 border-rose-500/40 text-rose-200"
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast.msg}</span>
        </div>
      )}

      {/* Mobile Top Bar */}
      <div className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 border-b border-[var(--color-border)] bg-[var(--color-navbar)] backdrop-blur-xl">
        <button
          type="button"
          onClick={() => setMobileMenu((p) => !p)}
          className="inline-flex items-center gap-2 text-sm font-bold"
        >
          {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          <span>Admin Panel</span>
        </button>
        <div className="flex items-center gap-2">
          <Link
            href="/id"
            target="_blank"
            className="px-3 py-1.5 rounded-full text-xs border border-[var(--color-border)]"
          >
            Lihat Web
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="p-2 rounded-full border border-[var(--color-border)] text-rose-400"
            aria-label="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Sidebar (Desktop fixed, Mobile drawer) */}
      <aside
        className={`${
          mobileMenu ? "block" : "hidden"
        } lg:block w-full lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-[var(--color-border)] bg-[var(--color-card)] p-4 flex flex-col justify-between`}
      >
        <div>
          <div className="hidden lg:flex items-center justify-between mb-6 px-2">
            <div>
              <h2 className="font-black text-base tracking-tight hero-gradient-text">
                AWRS ADMIN
              </h2>
              <p className="text-[11px] text-[var(--color-text-tertiary)]">Dynamic CMS</p>
            </div>
            <button
              type="button"
              onClick={refreshData}
              className="p-1.5 rounded-lg hover:bg-[var(--color-bg-tertiary)]"
              title="Refresh"
            >
              <RefreshCw className={`w-4 h-4 ${busy ? "animate-spin text-[var(--color-primary-text)]" : ""}`} />
            </button>
          </div>

          <nav className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setTab(item.key);
                    setMobileMenu(false);
                  }}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors text-left ${
                    active
                      ? "bg-[#550000]/15 text-[var(--color-primary-text)] border border-[#801515]/35"
                      : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)] border border-transparent"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:flex flex-col gap-2 pt-6 mt-6 border-t border-[var(--color-border)]">
          <Link
            href="/id"
            target="_blank"
            className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border border-[var(--color-border)] hover:border-[#801515]"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Lihat Website
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-rose-400 hover:bg-rose-500/10"
          >
            <LogOut className="w-3.5 h-3.5" />
            Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-5xl w-full mx-auto space-y-6 overflow-x-hidden">
        {/* TAB: OVERVIEW */}
        {tab === "overview" && data && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-black">Dashboard Overview</h1>
                <p className="text-xs sm:text-sm text-[var(--color-text-secondary)]">
                  Kelola seluruh konten dinamis portofolio langsung dari sini.
                </p>
              </div>
              <button
                type="button"
                onClick={seedSupabase}
                disabled={busy || !data.supabaseConnected}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold bg-[#550000] text-white hover:bg-[#750000] disabled:opacity-50"
              >
                <Database className="w-4 h-4" />
                Seed Data Awal ke Supabase
              </button>
            </div>

            {/* Supabase Connection Banner */}
            <div
              className={`rounded-2xl border p-5 ${
                data.supabaseConnected
                  ? "border-emerald-500/35 bg-emerald-500/10"
                  : "border-amber-500/35 bg-amber-500/10"
              }`}
            >
              <div className="flex items-center gap-2.5 font-bold text-sm">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    data.supabaseConnected ? "bg-emerald-400" : "bg-amber-400"
                  }`}
                />
                {data.supabaseConnected
                  ? "Supabase Terhubung & Aktif"
                  : "Mode Penyimpanan Lokal Aktif (Supabase Belum Diisi)"}
              </div>
              <p className="mt-2 text-xs text-[var(--color-text-secondary)] leading-relaxed">
                {data.supabaseConnected
                  ? "Semua perubahan yang kamu simpan di panel admin langsung tersimpan ke PostgreSQL & Storage Supabase. Klik 'Seed Data Awal ke Supabase' jika tabel masih kosong."
                  : "Perubahan profil, proyek, CV upload, dan lainnya saat ini tersimpan otomatis di penyimpanan lokal (data/ & public/uploads/). Jika ingin pindah ke cloud Supabase, isi NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, dan SUPABASE_SERVICE_ROLE_KEY di .env.local lalu jalankan supabase/schema.sql."}
              </p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {[
                { label: "Proyek", count: data.projects.length, target: "projects" as TabKey },
                { label: "Pengalaman", count: data.experiences.length, target: "experiences" as TabKey },
                { label: "Skills", count: data.skills.length, target: "skills" as TabKey },
                { label: "Pencapaian", count: data.achievements.length, target: "achievements" as TabKey },
                { label: "Artikel Blog", count: data.blogPosts.length, target: "blog" as TabKey },
                { label: "Stiker", count: data.stickers.length, target: "stickers" as TabKey },
                { label: "Visitor Pins", count: data.boardPins.length, target: "wall" as TabKey },
                { label: "Pesan Masuk", count: data.messages.length, target: "messages" as TabKey },
              ].map((card) => (
                <button
                  key={card.label}
                  type="button"
                  onClick={() => setTab(card.target)}
                  className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 text-left hover:border-[#801515]/60 transition-colors"
                >
                  <div className="text-2xl font-black text-[var(--color-primary-text)]">{card.count}</div>
                  <div className="mt-1 text-xs text-[var(--color-text-secondary)]">{card.label}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* TAB: SETTINGS */}
        {tab === "settings" && settingsForm && (
          <form onSubmit={saveSettings} className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-black">Profil & Teks Halaman Depan</h1>
              <button
                type="submit"
                disabled={busy}
                className="px-5 py-2.5 rounded-full text-xs font-semibold bg-[#550000] text-white hover:bg-[#750000]"
              >
                {busy ? "Menyimpan..." : "Simpan Perubahan"}
              </button>
            </div>

            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 space-y-4">
              <h2 className="font-bold text-sm text-[var(--color-primary-text)]">Hero & Identitas</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Field
                  label="Monogram Logo"
                  value={settingsForm.brand_monogram}
                  onChange={(v) => setSettingsForm({ ...settingsForm, brand_monogram: v })}
                />
                <Field
                  label="Nama Besar Hero"
                  value={settingsForm.hero_name}
                  onChange={(v) => setSettingsForm({ ...settingsForm, hero_name: v })}
                />
                <Field
                  label="Nama Lengkap (About)"
                  value={settingsForm.about_full_name}
                  onChange={(v) => setSettingsForm({ ...settingsForm, about_full_name: v })}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field
                  label="Subtitle Hero (EN)"
                  value={settingsForm.hero_subtitle_en}
                  onChange={(v) => setSettingsForm({ ...settingsForm, hero_subtitle_en: v })}
                />
                <Field
                  label="Subtitle Hero (ID)"
                  value={settingsForm.hero_subtitle_id}
                  onChange={(v) => setSettingsForm({ ...settingsForm, hero_subtitle_id: v })}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextAreaField
                  label="Marquee Atas EN (pisahkan koma)"
                  value={settingsForm.marquee_top_en.join(", ")}
                  onChange={(v) =>
                    setSettingsForm({
                      ...settingsForm,
                      marquee_top_en: v.split(",").map((s) => s.trim()).filter(Boolean),
                    })
                  }
                />
                <TextAreaField
                  label="Marquee Atas ID (pisahkan koma)"
                  value={settingsForm.marquee_top_id.join(", ")}
                  onChange={(v) =>
                    setSettingsForm({
                      ...settingsForm,
                      marquee_top_id: v.split(",").map((s) => s.trim()).filter(Boolean),
                    })
                  }
                />
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 space-y-4">
              <h2 className="font-bold text-sm text-[var(--color-primary-text)]">About, Globe, Pendidikan & CV</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextAreaField
                  label="Bio (EN)"
                  value={settingsForm.about_bio_en}
                  onChange={(v) => setSettingsForm({ ...settingsForm, about_bio_en: v })}
                />
                <TextAreaField
                  label="Bio (ID)"
                  value={settingsForm.about_bio_id}
                  onChange={(v) => setSettingsForm({ ...settingsForm, about_bio_id: v })}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <Field
                  label="Lokasi Globe (EN)"
                  value={settingsForm.globe_subtitle_en}
                  onChange={(v) => setSettingsForm({ ...settingsForm, globe_subtitle_en: v })}
                />
                <Field
                  label="Lokasi Globe (ID)"
                  value={settingsForm.globe_subtitle_id}
                  onChange={(v) => setSettingsForm({ ...settingsForm, globe_subtitle_id: v })}
                />
                <Field
                  label="Latitude"
                  type="number"
                  value={settingsForm.globe_lat}
                  onChange={(v) => setSettingsForm({ ...settingsForm, globe_lat: Number(v) })}
                />
                <Field
                  label="Longitude"
                  type="number"
                  value={settingsForm.globe_lng}
                  onChange={(v) => setSettingsForm({ ...settingsForm, globe_lng: Number(v) })}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Field
                  label="Kampus / Sekolah"
                  value={settingsForm.edu_school}
                  onChange={(v) => setSettingsForm({ ...settingsForm, edu_school: v })}
                />
                <Field
                  label="Gelar / Jurusan (ID)"
                  value={settingsForm.edu_degree_id}
                  onChange={(v) => setSettingsForm({ ...settingsForm, edu_degree_id: v })}
                />
                <Field
                  label="Periode Studi"
                  value={settingsForm.edu_period}
                  onChange={(v) => setSettingsForm({ ...settingsForm, edu_period: v })}
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-end gap-3">
                <div className="flex-1">
                  <Field
                    label="URL CV / Resume PDF"
                    value={settingsForm.cv_url}
                    onChange={(v) => setSettingsForm({ ...settingsForm, cv_url: v })}
                  />
                </div>
                <UploadButton
                  folder="cv"
                  accept=".pdf,application/pdf"
                  label="Upload CV (PDF)"
                  onUploaded={(url) => {
                    setSettingsForm({ ...settingsForm, cv_url: url });
                    notify("ok", "CV berhasil diupload! Jangan lupa klik 'Simpan Perubahan'.");
                  }}
                  onError={(msg) => notify("err", msg)}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 space-y-4">
              <h2 className="font-bold text-sm text-[var(--color-primary-text)]">GitHub, Kontak & Sosial Media</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field
                  label="Username GitHub (Heatmap & Stats)"
                  value={settingsForm.github_username}
                  onChange={(v) => setSettingsForm({ ...settingsForm, github_username: v })}
                />
                <Field
                  label="Email Kontak"
                  value={settingsForm.social_email}
                  onChange={(v) => setSettingsForm({ ...settingsForm, social_email: v })}
                />
                <Field
                  label="URL GitHub"
                  value={settingsForm.social_github}
                  onChange={(v) => setSettingsForm({ ...settingsForm, social_github: v })}
                />
                <Field
                  label="URL LinkedIn"
                  value={settingsForm.social_linkedin}
                  onChange={(v) => setSettingsForm({ ...settingsForm, social_linkedin: v })}
                />
                <Field
                  label="URL Booking (Cal.com / Calendly)"
                  value={settingsForm.booking_url}
                  onChange={(v) => setSettingsForm({ ...settingsForm, booking_url: v })}
                />
                <Field
                  label="Nama Copyright Footer"
                  value={settingsForm.copyright_name}
                  onChange={(v) => setSettingsForm({ ...settingsForm, copyright_name: v })}
                />
              </div>
            </div>
          </form>
        )}

        {/* TAB: PROJECTS */}
        {tab === "projects" && data && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <h1 className="text-2xl font-black">Kelola Proyek ({data.projects.length})</h1>
              <button
                type="button"
                onClick={() =>
                  setEditingProject({
                    id: "",
                    sort_order: data.projects.length + 1,
                    slug: `project-${Date.now()}`,
                    title: "",
                    category_en: "Web Application",
                    category_id: "Aplikasi Web",
                    period: "2026",
                    summary_en: "",
                    summary_id: "",
                    description_en: "",
                    description_id: "",
                    icon_url: "",
                    screenshots: [],
                    tech_stack: ["Next.js", "TypeScript"],
                    features_en: [],
                    features_id: [],
                    metrics: [],
                    links: {},
                    accent_color: "#801515",
                    featured: true,
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[#550000] text-white hover:bg-[#750000]"
              >
                <Plus className="w-4 h-4" />
                Tambah Proyek
              </button>
            </div>

            {editingProject && (
              <div className="rounded-3xl border border-[#801515]/40 bg-[var(--color-card)] p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-base">
                    {editingProject.id ? `Edit: ${editingProject.title}` : "Proyek Baru"}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setEditingProject(null)}
                    className="p-1.5 rounded-lg hover:bg-[var(--color-bg-tertiary)]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Field
                    label="Judul Proyek"
                    value={editingProject.title}
                    onChange={(v) =>
                      setEditingProject({
                        ...editingProject,
                        title: v,
                        slug: editingProject.id
                          ? editingProject.slug
                          : v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
                      })
                    }
                  />
                  <Field
                    label="Slug URL"
                    value={editingProject.slug}
                    onChange={(v) => setEditingProject({ ...editingProject, slug: v })}
                  />
                  <Field
                    label="Periode (mis. Q2 2026)"
                    value={editingProject.period}
                    onChange={(v) => setEditingProject({ ...editingProject, period: v })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <Field
                    label="Kategori (EN)"
                    value={editingProject.category_en}
                    onChange={(v) => setEditingProject({ ...editingProject, category_en: v })}
                  />
                  <Field
                    label="Kategori (ID)"
                    value={editingProject.category_id}
                    onChange={(v) => setEditingProject({ ...editingProject, category_id: v })}
                  />
                  <Field
                    label="Warna Aksen (Hex)"
                    value={editingProject.accent_color}
                    onChange={(v) => setEditingProject({ ...editingProject, accent_color: v })}
                  />
                  <Field
                    label="Urutan"
                    type="number"
                    value={editingProject.sort_order}
                    onChange={(v) =>
                      setEditingProject({ ...editingProject, sort_order: Number(v) })
                    }
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <TextAreaField
                    label="Ringkasan Kartu (EN)"
                    value={editingProject.summary_en}
                    onChange={(v) => setEditingProject({ ...editingProject, summary_en: v })}
                  />
                  <TextAreaField
                    label="Ringkasan Kartu (ID)"
                    value={editingProject.summary_id}
                    onChange={(v) => setEditingProject({ ...editingProject, summary_id: v })}
                  />
                  <TextAreaField
                    label="Deskripsi Lengkap (EN)"
                    rows={4}
                    value={editingProject.description_en}
                    onChange={(v) => setEditingProject({ ...editingProject, description_en: v })}
                  />
                  <TextAreaField
                    label="Deskripsi Lengkap (ID)"
                    rows={4}
                    value={editingProject.description_id}
                    onChange={(v) => setEditingProject({ ...editingProject, description_id: v })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field
                    label="Tech Stack (pisahkan koma)"
                    value={editingProject.tech_stack.join(", ")}
                    onChange={(v) =>
                      setEditingProject({
                        ...editingProject,
                        tech_stack: v.split(",").map((s) => s.trim()).filter(Boolean),
                      })
                    }
                  />
                  <div className="flex items-end gap-3">
                    <div className="flex-1">
                      <Field
                        label="URL Icon Aplikasi"
                        value={editingProject.icon_url}
                        onChange={(v) => setEditingProject({ ...editingProject, icon_url: v })}
                      />
                    </div>
                    <UploadButton
                      folder="projects"
                      label="Upload Icon"
                      onUploaded={(url) =>
                        setEditingProject({ ...editingProject, icon_url: url })
                      }
                      onError={(m) => notify("err", m)}
                    />
                  </div>
                </div>

                {/* Screenshots Upload + URLs */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
                      Screenshot URLs (pisahkan baris baru)
                    </label>
                    <UploadButton
                      folder="screenshots"
                      label="Tambah Screenshot"
                      onUploaded={(url) =>
                        setEditingProject({
                          ...editingProject,
                          screenshots: [...editingProject.screenshots, url],
                        })
                      }
                      onError={(m) => notify("err", m)}
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={editingProject.screenshots.join("\n")}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        screenshots: e.target.value
                          .split("\n")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl text-xs border border-[var(--color-border)] bg-[var(--color-bg-secondary)]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <TextAreaField
                    label="Fitur Utama EN (satu per baris)"
                    value={editingProject.features_en.join("\n")}
                    onChange={(v) =>
                      setEditingProject({
                        ...editingProject,
                        features_en: v.split("\n").map((s) => s.trim()).filter(Boolean),
                      })
                    }
                  />
                  <TextAreaField
                    label="Fitur Utama ID (satu per baris)"
                    value={editingProject.features_id.join("\n")}
                    onChange={(v) =>
                      setEditingProject({
                        ...editingProject,
                        features_id: v.split("\n").map((s) => s.trim()).filter(Boolean),
                      })
                    }
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field
                    label="Link GitHub"
                    value={editingProject.links.github || ""}
                    onChange={(v) =>
                      setEditingProject({
                        ...editingProject,
                        links: { ...editingProject.links, github: v },
                      })
                    }
                  />
                  <Field
                    label="Link Live / Demo"
                    value={editingProject.links.live || ""}
                    onChange={(v) =>
                      setEditingProject({
                        ...editingProject,
                        links: { ...editingProject.links, live: v },
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingProject.featured}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, featured: e.target.checked })
                      }
                      className="accent-[#801515]"
                    />
                    Tampilkan di Featured Projects (Halaman Depan)
                  </label>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => {
                      const { id, ...payload } = editingProject;
                      saveResource("projects", payload, id, () => setEditingProject(null));
                    }}
                    className="px-5 py-2.5 rounded-full text-xs font-semibold bg-[#550000] text-white hover:bg-[#750000]"
                  >
                    Simpan Proyek
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.projects.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: proj.accent_color }}
                      />
                      <h3 className="font-bold text-sm truncate">{proj.title}</h3>
                      {proj.featured && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#550000]/15 text-[var(--color-primary-text)]">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[var(--color-text-tertiary)] truncate mt-0.5">
                      /{proj.slug} · {proj.period}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setEditingProject(proj)}
                      className="px-3 py-1.5 rounded-xl text-xs border border-[var(--color-border)] hover:border-[#801515]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteResource("projects", proj.id)}
                      className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/10"
                      aria-label="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: EXPERIENCES */}
        {tab === "experiences" && data && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-black">Pengalaman ({data.experiences.length})</h1>
              <button
                type="button"
                onClick={() =>
                  setEditingExp({
                    id: "",
                    sort_order: data.experiences.length + 1,
                    period: "2026 – PRESENT",
                    role_en: "",
                    role_id: "",
                    company: "",
                    location: "",
                    description_en: "",
                    description_id: "",
                    icon: "code",
                    color: "#801515",
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[#550000] text-white"
              >
                <Plus className="w-4 h-4" />
                Tambah Pengalaman
              </button>
            </div>

            {editingExp && (
              <div className="rounded-2xl border border-[#801515]/40 bg-[var(--color-card)] p-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Field
                    label="Periode"
                    value={editingExp.period}
                    onChange={(v) => setEditingExp({ ...editingExp, period: v })}
                  />
                  <Field
                    label="Perusahaan / Institusi"
                    value={editingExp.company}
                    onChange={(v) => setEditingExp({ ...editingExp, company: v })}
                  />
                  <Field
                    label="Lokasi"
                    value={editingExp.location}
                    onChange={(v) => setEditingExp({ ...editingExp, location: v })}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field
                    label="Jabatan (EN)"
                    value={editingExp.role_en}
                    onChange={(v) => setEditingExp({ ...editingExp, role_en: v })}
                  />
                  <Field
                    label="Jabatan (ID)"
                    value={editingExp.role_id}
                    onChange={(v) => setEditingExp({ ...editingExp, role_id: v })}
                  />
                  <TextAreaField
                    label="Deskripsi (EN)"
                    value={editingExp.description_en}
                    onChange={(v) => setEditingExp({ ...editingExp, description_en: v })}
                  />
                  <TextAreaField
                    label="Deskripsi (ID)"
                    value={editingExp.description_id}
                    onChange={(v) => setEditingExp({ ...editingExp, description_id: v })}
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-1.5">
                      Ikon
                    </label>
                    <select
                      value={editingExp.icon}
                      onChange={(e) =>
                        setEditingExp({
                          ...editingExp,
                          icon: e.target.value as ExperienceItem["icon"],
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl text-sm border border-[var(--color-border)] bg-[var(--color-bg-secondary)]"
                    >
                      <option value="code">Code</option>
                      <option value="book">Book / Tutor</option>
                      <option value="smartphone">Mobile</option>
                      <option value="globe">Globe / Web</option>
                      <option value="briefcase">Briefcase</option>
                    </select>
                  </div>
                  <Field
                    label="Warna (Hex)"
                    value={editingExp.color}
                    onChange={(v) => setEditingExp({ ...editingExp, color: v })}
                  />
                  <Field
                    label="Urutan"
                    type="number"
                    value={editingExp.sort_order}
                    onChange={(v) => setEditingExp({ ...editingExp, sort_order: Number(v) })}
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingExp(null)}
                    className="px-4 py-2 rounded-full text-xs border border-[var(--color-border)]"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const { id, ...payload } = editingExp;
                      saveResource("experiences", payload, id, () => setEditingExp(null));
                    }}
                    className="px-5 py-2 rounded-full text-xs font-semibold bg-[#550000] text-white"
                  >
                    Simpan
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-3">
              {data.experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-xs font-mono" style={{ color: exp.color }}>
                      {exp.period}
                    </div>
                    <div className="font-bold text-sm">{exp.role_id}</div>
                    <div className="text-xs text-[var(--color-text-tertiary)]">{exp.company}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingExp(exp)}
                      className="px-3 py-1.5 rounded-xl text-xs border border-[var(--color-border)]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteResource("experiences", exp.id)}
                      className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: SKILLS */}
        {tab === "skills" && data && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-black">Skills ({data.skills.length})</h1>
              <button
                type="button"
                onClick={() =>
                  setEditingSkill({
                    id: "",
                    sort_order: data.skills.length + 1,
                    name: "",
                    category: "Frontend",
                    icon_key: "code",
                    color: "#801515",
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[#550000] text-white"
              >
                <Plus className="w-4 h-4" />
                Tambah Skill
              </button>
            </div>

            {editingSkill && (
              <div className="rounded-2xl border border-[#801515]/40 bg-[var(--color-card)] p-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
                  <Field
                    label="Nama Skill"
                    value={editingSkill.name}
                    onChange={(v) => setEditingSkill({ ...editingSkill, name: v })}
                  />
                  <Field
                    label="Kategori"
                    value={editingSkill.category}
                    onChange={(v) => setEditingSkill({ ...editingSkill, category: v })}
                  />
                  <Field
                    label="Icon Key (nextjs/react/flutter/figma/docker/github/supabase/tailwind)"
                    value={editingSkill.icon_key}
                    onChange={(v) => setEditingSkill({ ...editingSkill, icon_key: v })}
                  />
                  <Field
                    label="Warna (Hex)"
                    value={editingSkill.color}
                    onChange={(v) => setEditingSkill({ ...editingSkill, color: v })}
                  />
                  <Field
                    label="Urutan"
                    type="number"
                    value={editingSkill.sort_order}
                    onChange={(v) =>
                      setEditingSkill({ ...editingSkill, sort_order: Number(v) })
                    }
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingSkill(null)}
                    className="px-4 py-2 rounded-full text-xs border border-[var(--color-border)]"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const { id, ...payload } = editingSkill;
                      saveResource("skills", payload, id, () => setEditingSkill(null));
                    }}
                    className="px-5 py-2 rounded-full text-xs font-semibold bg-[#550000] text-white"
                  >
                    Simpan
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {data.skills.map((sk) => (
                <div
                  key={sk.id}
                  className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-3.5 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: sk.color }}
                    />
                    <div className="min-w-0">
                      <div className="font-bold text-sm truncate">{sk.name}</div>
                      <div className="text-[11px] text-[var(--color-text-tertiary)]">
                        {sk.category}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setEditingSkill(sk)}
                      className="px-2.5 py-1 rounded-lg text-xs border border-[var(--color-border)]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteResource("skills", sk.id)}
                      className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: ACHIEVEMENTS */}
        {tab === "achievements" && data && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-black">Pencapaian ({data.achievements.length})</h1>
              <button
                type="button"
                onClick={() =>
                  setEditingAch({
                    id: "",
                    sort_order: data.achievements.length + 1,
                    title_en: "",
                    title_id: "",
                    issuer: "",
                    date_label: "2026",
                    description_en: "",
                    description_id: "",
                    icon: "trophy",
                    color: "#f59e0b",
                    has_particles: false,
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[#550000] text-white"
              >
                <Plus className="w-4 h-4" />
                Tambah Pencapaian
              </button>
            </div>

            {editingAch && (
              <div className="rounded-2xl border border-[#801515]/40 bg-[var(--color-card)] p-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field
                    label="Judul (EN)"
                    value={editingAch.title_en}
                    onChange={(v) => setEditingAch({ ...editingAch, title_en: v })}
                  />
                  <Field
                    label="Judul (ID)"
                    value={editingAch.title_id}
                    onChange={(v) => setEditingAch({ ...editingAch, title_id: v })}
                  />
                  <Field
                    label="Penyelenggara"
                    value={editingAch.issuer}
                    onChange={(v) => setEditingAch({ ...editingAch, issuer: v })}
                  />
                  <Field
                    label="Tanggal (mis. FEB 2026)"
                    value={editingAch.date_label}
                    onChange={(v) => setEditingAch({ ...editingAch, date_label: v })}
                  />
                  <TextAreaField
                    label="Deskripsi (EN)"
                    value={editingAch.description_en}
                    onChange={(v) => setEditingAch({ ...editingAch, description_en: v })}
                  />
                  <TextAreaField
                    label="Deskripsi (ID)"
                    value={editingAch.description_id}
                    onChange={(v) => setEditingAch({ ...editingAch, description_id: v })}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <label className="inline-flex items-center gap-2 text-xs">
                    <input
                      type="checkbox"
                      checked={editingAch.has_particles}
                      onChange={(e) =>
                        setEditingAch({ ...editingAch, has_particles: e.target.checked })
                      }
                      className="accent-[#801515]"
                    />
                    Aktifkan Partikel Mengambang
                  </label>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingAch(null)}
                      className="px-4 py-2 rounded-full text-xs border border-[var(--color-border)]"
                    >
                      Batal
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const { id, ...payload } = editingAch;
                        saveResource("achievements", payload, id, () => setEditingAch(null));
                      }}
                      className="px-5 py-2 rounded-full text-xs font-semibold bg-[#550000] text-white"
                    >
                      Simpan
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-3">
              {data.achievements.map((ach) => (
                <div
                  key={ach.id}
                  className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-bold text-sm">{ach.title_id}</div>
                    <div className="text-xs text-[var(--color-text-tertiary)]">
                      {ach.issuer} · {ach.date_label}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingAch(ach)}
                      className="px-3 py-1.5 rounded-xl text-xs border border-[var(--color-border)]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteResource("achievements", ach.id)}
                      className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: BLOG */}
        {tab === "blog" && data && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-black">Artikel Blog ({data.blogPosts.length})</h1>
              <button
                type="button"
                onClick={() =>
                  setEditingBlog({
                    id: "",
                    slug: `post-${Date.now()}`,
                    title_en: "",
                    title_id: "",
                    excerpt_en: "",
                    excerpt_id: "",
                    content_en: "",
                    content_id: "",
                    cover_url: "",
                    tags: ["Engineering"],
                    featured: false,
                    published: true,
                    published_at: new Date().toISOString(),
                    reading_minutes: 4,
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[#550000] text-white"
              >
                <Plus className="w-4 h-4" />
                Tulis Artikel
              </button>
            </div>

            {editingBlog && (
              <div className="rounded-2xl border border-[#801515]/40 bg-[var(--color-card)] p-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field
                    label="Judul (EN)"
                    value={editingBlog.title_en}
                    onChange={(v) =>
                      setEditingBlog({
                        ...editingBlog,
                        title_en: v,
                        slug: editingBlog.id
                          ? editingBlog.slug
                          : v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
                      })
                    }
                  />
                  <Field
                    label="Judul (ID)"
                    value={editingBlog.title_id}
                    onChange={(v) => setEditingBlog({ ...editingBlog, title_id: v })}
                  />
                  <Field
                    label="Slug"
                    value={editingBlog.slug}
                    onChange={(v) => setEditingBlog({ ...editingBlog, slug: v })}
                  />
                  <Field
                    label="Tags (pisahkan koma)"
                    value={editingBlog.tags.join(", ")}
                    onChange={(v) =>
                      setEditingBlog({
                        ...editingBlog,
                        tags: v.split(",").map((s) => s.trim()).filter(Boolean),
                      })
                    }
                  />
                  <TextAreaField
                    label="Ringkasan (EN)"
                    value={editingBlog.excerpt_en}
                    onChange={(v) => setEditingBlog({ ...editingBlog, excerpt_en: v })}
                  />
                  <TextAreaField
                    label="Ringkasan (ID)"
                    value={editingBlog.excerpt_id}
                    onChange={(v) => setEditingBlog({ ...editingBlog, excerpt_id: v })}
                  />
                  <TextAreaField
                    label="Isi Artikel (EN)"
                    rows={5}
                    value={editingBlog.content_en}
                    onChange={(v) => setEditingBlog({ ...editingBlog, content_en: v })}
                  />
                  <TextAreaField
                    label="Isi Artikel (ID)"
                    rows={5}
                    value={editingBlog.content_id}
                    onChange={(v) => setEditingBlog({ ...editingBlog, content_id: v })}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4 text-xs">
                    <label className="inline-flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={editingBlog.published}
                        onChange={(e) =>
                          setEditingBlog({ ...editingBlog, published: e.target.checked })
                        }
                        className="accent-[#801515]"
                      />
                      Publish
                    </label>
                    <label className="inline-flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={editingBlog.featured}
                        onChange={(e) =>
                          setEditingBlog({ ...editingBlog, featured: e.target.checked })
                        }
                        className="accent-[#801515]"
                      />
                      Featured
                    </label>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingBlog(null)}
                      className="px-4 py-2 rounded-full text-xs border border-[var(--color-border)]"
                    >
                      Batal
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const { id, ...payload } = editingBlog;
                        saveResource("blog_posts", payload, id, () => setEditingBlog(null));
                      }}
                      className="px-5 py-2 rounded-full text-xs font-semibold bg-[#550000] text-white"
                    >
                      Simpan Artikel
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-3">
              {data.blogPosts.map((post) => (
                <div
                  key={post.id}
                  className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="font-bold text-sm truncate">{post.title_id}</div>
                    <div className="text-xs text-[var(--color-text-tertiary)]">
                      /{post.slug} · {post.published ? "Published" : "Draft"}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingBlog(post)}
                      className="px-3 py-1.5 rounded-xl text-xs border border-[var(--color-border)]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteResource("blog_posts", post.id)}
                      className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: STICKERS */}
        {tab === "stickers" && data && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-black">Stiker Papan Misc ({data.stickers.length})</h1>
              <button
                type="button"
                onClick={() =>
                  setEditingSticker({
                    id: "",
                    sort_order: data.stickers.length + 1,
                    label: "New Sticker",
                    kind: "badge",
                    image_url: "",
                    quote_text: "🔥 Awesome",
                    x_percent: 30,
                    y_percent: 30,
                    rotation: -5,
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[#550000] text-white"
              >
                <Plus className="w-4 h-4" />
                Tambah Stiker
              </button>
            </div>

            {editingSticker && (
              <div className="rounded-2xl border border-[#801515]/40 bg-[var(--color-card)] p-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Field
                    label="Label"
                    value={editingSticker.label}
                    onChange={(v) => setEditingSticker({ ...editingSticker, label: v })}
                  />
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-1.5">
                      Tipe
                    </label>
                    <select
                      value={editingSticker.kind}
                      onChange={(e) =>
                        setEditingSticker({
                          ...editingSticker,
                          kind: e.target.value as StickerItem["kind"],
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl text-sm border border-[var(--color-border)] bg-[var(--color-bg-secondary)]"
                    >
                      <option value="badge">Badge Teks</option>
                      <option value="quote">Kartu Quote</option>
                      <option value="image">Gambar PNG</option>
                    </select>
                  </div>
                  <Field
                    label="Teks / Quote"
                    value={editingSticker.quote_text}
                    onChange={(v) => setEditingSticker({ ...editingSticker, quote_text: v })}
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <Field
                    label="Posisi X (%)"
                    type="number"
                    value={editingSticker.x_percent}
                    onChange={(v) =>
                      setEditingSticker({ ...editingSticker, x_percent: Number(v) })
                    }
                  />
                  <Field
                    label="Posisi Y (%)"
                    type="number"
                    value={editingSticker.y_percent}
                    onChange={(v) =>
                      setEditingSticker({ ...editingSticker, y_percent: Number(v) })
                    }
                  />
                  <Field
                    label="Rotasi (deg)"
                    type="number"
                    value={editingSticker.rotation}
                    onChange={(v) =>
                      setEditingSticker({ ...editingSticker, rotation: Number(v) })
                    }
                  />
                </div>
                <div className="flex flex-col sm:flex-row sm:items-end gap-3">
                  <div className="flex-1">
                    <Field
                      label="URL Gambar (jika tipe image)"
                      value={editingSticker.image_url}
                      onChange={(v) => setEditingSticker({ ...editingSticker, image_url: v })}
                    />
                  </div>
                  <UploadButton
                    folder="stickers"
                    label="Upload PNG Stiker"
                    onUploaded={(url) =>
                      setEditingSticker({ ...editingSticker, kind: "image", image_url: url })
                    }
                    onError={(m) => notify("err", m)}
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingSticker(null)}
                    className="px-4 py-2 rounded-full text-xs border border-[var(--color-border)]"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const { id, ...payload } = editingSticker;
                      saveResource("stickers", payload, id, () => setEditingSticker(null));
                    }}
                    className="px-5 py-2 rounded-full text-xs font-semibold bg-[#550000] text-white"
                  >
                    Simpan
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {data.stickers.map((st) => (
                <div
                  key={st.id}
                  className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 flex items-center justify-between"
                >
                  <div>
                    <div className="font-bold text-sm">{st.label}</div>
                    <div className="text-xs text-[var(--color-text-tertiary)]">
                      {st.kind} · ({st.x_percent}%, {st.y_percent}%)
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingSticker(st)}
                      className="px-3 py-1.5 rounded-xl text-xs border border-[var(--color-border)]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteResource("stickers", st.id)}
                      className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: VISITOR WALL */}
        {tab === "wall" && data && (
          <div className="space-y-6">
            <h1 className="text-2xl font-black">Moderasi Visitor Wall ({data.boardPins.length})</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {data.boardPins.map((pin) => (
                <div
                  key={pin.id}
                  className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 space-y-3"
                >
                  {pin.drawing_url && (
                    <img
                      src={pin.drawing_url}
                      alt={pin.author_name}
                      className="w-full h-32 object-contain rounded-xl bg-[var(--color-bg-secondary)]"
                    />
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-bold text-sm truncate">{pin.author_name}</div>
                      <div className="text-xs text-[var(--color-text-tertiary)] truncate">
                        {pin.note || pin.author_handle}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteResource("board_pins", pin.id)}
                      className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/10 shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: MESSAGES */}
        {tab === "messages" && data && (
          <div className="space-y-6">
            <h1 className="text-2xl font-black">Kotak Masuk Kontak ({data.messages.length})</h1>
            {data.messages.length === 0 ? (
              <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-8 text-center text-sm text-[var(--color-text-tertiary)]">
                Belum ada pesan masuk. Pesan dari halaman Contact akan tampil di sini.
              </div>
            ) : (
              <div className="space-y-3">
                {data.messages.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-bold text-sm">{m.name}</span>{" "}
                        <span className="text-xs text-[var(--color-primary-text)]">({m.email})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] border border-[var(--color-border)]">
                          {m.topic}
                        </span>
                        <button
                          type="button"
                          onClick={() => deleteResource("contact_messages", m.id)}
                          className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-[var(--color-text-secondary)] whitespace-pre-line">
                      {m.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
