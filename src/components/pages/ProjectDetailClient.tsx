"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Smartphone,
  CheckCircle2,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { Locale, ProjectItem } from "@/types/portfolio";
import { UI_COPY } from "@/lib/i18n";

export function ProjectDetailClient({
  locale,
  project,
}: {
  locale: Locale;
  project: ProjectItem;
}) {
  const t = UI_COPY[locale].projectsPage;
  const [slide, setSlide] = useState(0);

  const category = locale === "id" ? project.category_id : project.category_en;
  const desc = locale === "id" ? project.description_id : project.description_en;
  const features = locale === "id" ? project.features_id : project.features_en;
  const screenshots = project.screenshots || [];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-28 sm:pt-36 pb-24">
      <Link
        href={`/${locale}/projects`}
        className="inline-flex items-center gap-2 text-xs sm:text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary-text)] transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        {t.backToProjects}
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-5">
        {project.icon_url ? (
          <img
            src={project.icon_url}
            alt={project.title}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-[var(--color-border)]"
          />
        ) : (
          <div
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-xl shrink-0"
            style={{ backgroundColor: project.accent_color }}
          >
            {project.title.slice(0, 2).toUpperCase()}
          </div>
        )}
        <div>
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
            <span style={{ color: project.accent_color }}>{category}</span>
            <span className="text-[var(--color-text-tertiary)]">·</span>
            <span className="text-[var(--color-text-tertiary)]">{project.period}</span>
          </div>
          <h1 className="mt-1 text-3xl sm:text-5xl font-black tracking-tight text-[var(--color-text)]">
            {project.title}
          </h1>
        </div>
      </div>

      {/* Links Bar */}
      {(project.links.live ||
        project.links.github ||
        project.links.appstore ||
        project.links.playstore ||
        project.links.microsoft) && (
        <div className="mt-6 flex flex-wrap gap-2.5">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[#550000] text-white hover:bg-[#750000] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Preview
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border border-[var(--color-border)] bg-[var(--color-card)] hover:border-[#801515]/60 transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              GitHub
            </a>
          )}
          {project.links.appstore && (
            <a
              href={project.links.appstore}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border border-[var(--color-border)] bg-[var(--color-card)] hover:border-[#801515]/60 transition-colors"
            >
              <Smartphone className="w-3.5 h-3.5" />
              App Store
            </a>
          )}
          {project.links.playstore && (
            <a
              href={project.links.playstore}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border border-[var(--color-border)] bg-[var(--color-card)] hover:border-[#801515]/60 transition-colors"
            >
              <Smartphone className="w-3.5 h-3.5" />
              Google Play
            </a>
          )}
        </div>
      )}

      {/* Metrics Row */}
      {project.metrics && project.metrics.length > 0 && (
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          {project.metrics.map((m, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 sm:p-5"
            >
              <div className="text-2xl sm:text-3xl font-black text-[var(--color-text)]">
                {m.value}
              </div>
              <div className="mt-1 text-xs text-[var(--color-text-tertiary)]">
                {locale === "id" ? m.label_id : m.label_en}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Interactive Screenshot Carousel */}
      {screenshots.length > 0 && (
        <div className="mt-10 rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 sm:p-6">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[var(--color-bg-secondary)] flex items-center justify-center">
            <img
              src={screenshots[slide]}
              alt={`${project.title} screenshot ${slide + 1}`}
              className="w-full h-full object-contain"
            />
            {screenshots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setSlide((s) => (s - 1 + screenshots.length) % screenshots.length)
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-[#550000] transition-colors"
                  aria-label="Previous"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSlide((s) => (s + 1) % screenshots.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-[#550000] transition-colors"
                  aria-label="Next"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>
          {screenshots.length > 1 && (
            <div className="mt-4 flex items-center justify-center gap-2">
              {screenshots.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlide(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === slide ? "w-6 bg-[#801515]" : "w-2 bg-[var(--color-border)]"
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Description & Features */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-7 space-y-6">
          <p className="text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed whitespace-pre-line">
            {desc}
          </p>

          {features.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-[var(--color-text)] mb-4">
                {t.coreFeatures}
              </h2>
              <ul className="space-y-3">
                {features.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-[var(--color-text-secondary)]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[var(--color-primary-text)] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="md:col-span-5">
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 sm:p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-4">
              {t.techStack}
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.tech_stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full text-xs font-medium border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
