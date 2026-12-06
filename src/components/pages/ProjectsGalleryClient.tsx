"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Locale, ProjectItem } from "@/types/portfolio";
import { UI_COPY } from "@/lib/i18n";

export function ProjectsGalleryClient({
  locale,
  projects,
}: {
  locale: Locale;
  projects: ProjectItem[];
}) {
  const t = UI_COPY[locale].projectsPage;
  const [activeCategory, setActiveCategory] = useState<string>("ALL");

  const categories = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => {
      set.add(locale === "id" ? p.category_id : p.category_en);
    });
    return Array.from(set);
  }, [projects, locale]);

  const filtered = useMemo(() => {
    if (activeCategory === "ALL") return projects;
    return projects.filter(
      (p) => (locale === "id" ? p.category_id : p.category_en) === activeCategory
    );
  }, [projects, activeCategory, locale]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-28 sm:pt-36 pb-24">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.25em] text-[var(--color-primary-text)] uppercase">
          {t.eyebrow}
        </p>
        <h1 className="mt-2 text-3xl sm:text-5xl font-black tracking-tight text-[var(--color-text)]">
          {t.titlePrefix}{" "}
          <span className="font-display-serif italic font-semibold text-[var(--color-primary-text)]">
            {t.titleAccent}
          </span>
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[var(--color-text-secondary)]">
          {t.subtitle}
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveCategory("ALL")}
          className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-colors ${
            activeCategory === "ALL"
              ? "bg-[#550000] text-white border-[#801515]"
              : "border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
          }`}
        >
          {t.all} ({projects.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              activeCategory === cat
                ? "bg-[#550000] text-white border-[#801515]"
                : "border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 2-Column Gallery */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {filtered.map((proj, idx) => {
          const cat = locale === "id" ? proj.category_id : proj.category_en;
          const summary = locale === "id" ? proj.summary_id : proj.summary_en;
          return (
            <Link
              key={proj.id}
              href={`/${locale}/projects/${proj.slug}`}
              className="group rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] overflow-hidden hover:border-[#801515]/60 transition-all flex flex-col justify-between"
            >
              <div
                className="h-48 sm:h-56 relative border-b border-[var(--color-border)] bg-dot-grid flex items-center justify-center p-6 overflow-hidden"
                style={{
                  backgroundImage: `radial-gradient(circle at center, ${proj.accent_color}28, transparent 70%), radial-gradient(${proj.accent_color}22 1px, transparent 1px)`,
                  backgroundSize: "100% 100%, 14px 14px",
                }}
              >
                <span className="absolute top-4 left-4 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border border-[var(--color-border)] bg-[var(--color-card)]/90">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="absolute top-4 right-4 text-xs font-mono text-[var(--color-text-secondary)]">
                  {proj.period}
                </span>

                {proj.screenshots && proj.screenshots[0] ? (
                  <img
                    src={proj.screenshots[0]}
                    alt={proj.title}
                    className="h-full w-auto rounded-xl object-cover shadow-2xl border border-[var(--color-border)] group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-2xl group-hover:scale-110 transition-transform duration-300"
                    style={{ backgroundColor: proj.accent_color }}
                  >
                    {proj.title.slice(0, 2).toUpperCase()}
                  </div>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-[var(--color-primary-text)]">{cat}</p>
                      <h2 className="mt-1 text-xl font-bold text-[var(--color-text)]">
                        {proj.title}
                      </h2>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-[var(--color-text-tertiary)] group-hover:text-[var(--color-primary-text)] transition-colors shrink-0" />
                  </div>
                  <p className="mt-3 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    {summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {proj.tech_stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-full text-[11px] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
