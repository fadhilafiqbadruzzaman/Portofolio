"use client";

import React, { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  FileText,
  Globe,
  Home,
  Mail,
  Moon,
  Palette,
  Search,
  Sun,
  X,
} from "lucide-react";
import { Locale, ProjectItem, SiteSettings } from "@/types/portfolio";
import { UI_COPY } from "@/lib/i18n";
import { useTheme } from "@/components/ThemeProvider";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  projects: ProjectItem[];
  settings: SiteSettings;
}

export function CommandPalette({
  open,
  onClose,
  locale,
  projects,
  settings,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const t = UI_COPY[locale].cmd;
  const nav = UI_COPY[locale].nav;

  const handleClose = () => {
    setQuery("");
    onClose();
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) {
          setQuery("");
          onClose();
        }
      } else if (e.key === "Escape" && open) {
        setQuery("");
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects.slice(0, 5);
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category_en.toLowerCase().includes(q) ||
        p.category_id.toLowerCase().includes(q) ||
        p.tech_stack.some((s) => s.toLowerCase().includes(q))
    );
  }, [projects, query]);

  const pages = useMemo(
    () => [
      { label: nav.home, href: `/${locale}`, icon: Home },
      { label: nav.projects, href: `/${locale}/projects`, icon: Briefcase },
      { label: nav.blog, href: `/${locale}/blog`, icon: BookOpen },
      { label: nav.wall, href: `/${locale}/wall`, icon: Palette },
      { label: nav.contact, href: `/${locale}/contact`, icon: Mail },
    ],
    [locale, nav]
  );

  const filteredPages = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return pages;
    return pages.filter((p) => p.label.toLowerCase().includes(q));
  }, [pages, query]);

  const navigate = (href: string) => {
    handleClose();
    router.push(href);
  };

  const switchLocale = () => {
    const targetLocale: Locale = locale === "en" ? "id" : "en";
    const nextPath = pathname.replace(/^\/(en|id)(?=\/|$)/, `/${targetLocale}`);
    handleClose();
    router.push(nextPath.startsWith(`/${targetLocale}`) ? nextPath : `/${targetLocale}`);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-150"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] shadow-[0_24px_80px_rgba(0,0,0,0.65)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--color-border)]">
          <Search className="w-4 h-4 text-[var(--color-primary-text)] shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full bg-transparent text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-tertiary)] focus:outline-none"
          />
          <button
            type="button"
            onClick={handleClose}
            className="p-1 rounded-lg text-[var(--color-text-tertiary)] hover:text-[var(--color-text)] hover:bg-[var(--color-bg-tertiary)] transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Actions Row */}
        <div className="flex flex-wrap items-center gap-2 px-4 py-2.5 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]/60">
          <button
            type="button"
            onClick={() => navigate(`/${locale}/contact`)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#550000] text-white hover:bg-[#750000] transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{t.reachOut}</span>
          </button>
          <button
            type="button"
            onClick={switchLocale}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-[var(--color-primary-text)]" />
            <span>{t.language}</span>
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors"
          >
            <span key={theme} className="inline-flex items-center gap-1.5">
              {theme === "dark" ? (
                <Sun className="w-3.5 h-3.5 text-amber-400" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-[var(--color-primary-text)]" />
              )}
              <span>{theme === "dark" ? t.themeLight : t.themeDark}</span>
            </span>
          </button>
        </div>

        {/* Scrollable List */}
        <div className="max-h-[52vh] overflow-y-auto p-3 space-y-4">
          {filteredPages.length > 0 && (
            <div>
              <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
                {t.pages}
              </p>
              <div className="space-y-1">
                {filteredPages.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.href}
                      type="button"
                      onClick={() => navigate(item.href)}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm text-[var(--color-text)] hover:bg-[var(--color-card-hover)] transition-colors text-left"
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-[var(--color-primary-text)]" />
                        {item.label}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--color-text-tertiary)]" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {filteredProjects.length > 0 && (
            <div>
              <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
                {t.projects}
              </p>
              <div className="space-y-1">
                {filteredProjects.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => navigate(`/${locale}/projects/${proj.slug}`)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm hover:bg-[var(--color-card-hover)] transition-colors text-left"
                  >
                    <div>
                      <div className="font-medium text-[var(--color-text)]">{proj.title}</div>
                      <div className="text-xs text-[var(--color-text-tertiary)]">
                        {locale === "id" ? proj.category_id : proj.category_en} · {proj.period}
                      </div>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--color-text-tertiary)] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredPages.length === 0 && filteredProjects.length === 0 && (
            <p className="py-6 text-center text-sm text-[var(--color-text-tertiary)]">
              {t.noResults}
            </p>
          )}

          <div className="pt-2 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-2 px-2 text-xs text-[var(--color-text-tertiary)]">
            <div className="flex items-center gap-3">
              <a
                href={settings.social_github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[var(--color-text)] transition-colors"
              >
                GitHub
              </a>
              <a
                href={settings.social_linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[var(--color-text)] transition-colors"
              >
                LinkedIn
              </a>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => navigate(`/${locale}/privacy`)}
                className="inline-flex items-center gap-1 hover:text-[var(--color-text)] transition-colors"
              >
                <FileText className="w-3 h-3" />
                {UI_COPY[locale].footer.privacy}
              </button>
              <button
                type="button"
                onClick={() => navigate(`/${locale}/terms`)}
                className="hover:text-[var(--color-text)] transition-colors"
              >
                {UI_COPY[locale].footer.terms}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
