"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Locale, ProjectItem, SiteSettings } from "@/types/portfolio";
import { UI_COPY } from "@/lib/i18n";
import { BrandLogo } from "@/components/BrandLogo";
import { CommandPalette } from "@/components/CommandPalette";

interface FloatingNavbarProps {
  locale: Locale;
  projects: ProjectItem[];
  settings: SiteSettings;
}

export function FloatingNavbar({ locale, projects, settings }: FloatingNavbarProps) {
  const pathname = usePathname();
  const t = UI_COPY[locale].nav;

  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [greeting, setGreeting] = useState<string>(t.greetingAfternoon);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const hr = new Date().getHours();
      if (hr < 12) setGreeting(t.greetingMorning);
      else if (hr < 18) setGreeting(t.greetingAfternoon);
      else setGreeting(t.greetingEvening);
    });
    return () => cancelAnimationFrame(id);
  }, [t.greetingMorning, t.greetingAfternoon, t.greetingEvening]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const links = [
    { label: t.home, href: `/${locale}` },
    { label: t.projects, href: `/${locale}/projects` },
    { label: t.blog, href: `/${locale}/blog` },
    { label: t.wall, href: `/${locale}/wall` },
    { label: t.contact, href: `/${locale}/contact` },
  ];

  const expanded = !isHome || scrolled || hovered;

  const isActiveLink = (href: string) => {
    if (href === `/${locale}`) return pathname === `/${locale}`;
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 pointer-events-none">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-3.5 sm:pt-5 flex items-center justify-between gap-2">
          {/* Left: Monogram Logo */}
          <Link
            href={`/${locale}`}
            className="pointer-events-auto shrink-0"
            aria-label="Home"
          >
            <BrandLogo monogram={settings.brand_monogram} />
          </Link>

          {/* Center Desktop Pill */}
          <nav
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="hidden md:flex pointer-events-auto relative items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-navbar)] backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-all duration-300 overflow-hidden"
          >
            {/* Top Pink Glow Beam */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1.5px] bg-gradient-to-r from-transparent via-[#d4547e] to-transparent"
            />
            {!expanded ? (
              <button
                type="button"
                onClick={() => setHovered(true)}
                className="px-5 py-2 text-xs font-medium tracking-wide text-[var(--color-text)] flex items-center gap-2 whitespace-nowrap"
              >
                <span className="inline-block w-2 h-2 rounded-full bg-[#d4547e] shadow-[0_0_8px_#d4547e]" />
                {greeting}
              </button>
            ) : (
              <div className="flex items-center gap-1 p-1.5">
                {links.map((item) => {
                  const active = isActiveLink(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 whitespace-nowrap ${
                        active
                          ? "bg-[#d4547e]/15 text-[#e07a9c] border border-[#d4547e]/35 shadow-[0_0_14px_rgba(212,84,126,0.2)]"
                          : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:bg-[var(--color-bg-tertiary)]/70 border border-transparent"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            )}
          </nav>

          {/* Center Mobile Pill Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            className="md:hidden pointer-events-auto relative flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--color-border)] bg-[var(--color-navbar)] backdrop-blur-xl text-xs font-medium text-[var(--color-text)] shadow-lg"
            aria-label="Toggle Menu"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-[#d4547e] shadow-[0_0_8px_#d4547e]" />
            <span className="truncate max-w-[130px]">
              {mobileOpen ? "Menu" : greeting}
            </span>
            {mobileOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
          </button>

          {/* Right: Command Palette Button */}
          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            aria-label={t.openCmd}
            className="pointer-events-auto shrink-0 w-9 h-9 rounded-xl border border-[var(--color-border)] bg-[var(--color-navbar)] backdrop-blur-xl flex items-center justify-center text-sm font-semibold text-[var(--color-text-secondary)] hover:text-[#e07a9c] hover:border-[#d4547e]/50 transition-all shadow-lg"
            title="Command Palette (Ctrl/Cmd + K)"
          >
            ⌘
          </button>
        </div>

        {/* Mobile Dropdown Drawer (never overflows viewport) */}
        {mobileOpen && (
          <div className="md:hidden pointer-events-auto mx-4 mt-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-navbar)] backdrop-blur-xl p-2 shadow-2xl">
            <div className="grid grid-cols-2 gap-1.5">
              {links.map((item) => {
                const active = isActiveLink(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-medium text-center transition-colors ${
                      active
                        ? "bg-[#d4547e]/20 text-[#e07a9c] border border-[#d4547e]/40"
                        : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)] border border-transparent"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setCmdOpen(true);
                }}
                className="px-3 py-2.5 rounded-xl text-xs font-medium text-center text-[var(--color-text-secondary)] bg-[var(--color-bg-tertiary)]/70"
              >
                ⌘ Search / Theme
              </button>
            </div>
          </div>
        )}
      </header>

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        locale={locale}
        projects={projects}
        settings={settings}
      />
    </>
  );
}
