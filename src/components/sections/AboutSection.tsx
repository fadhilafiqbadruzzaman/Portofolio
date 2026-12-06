"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Download, GraduationCap, Quote } from "lucide-react";
import { Locale, SiteSettings } from "@/types/portfolio";
import { UI_COPY } from "@/lib/i18n";
import { CobeGlobe } from "@/components/sections/CobeGlobe";
import { AnalogClock } from "@/components/sections/AnalogClock";

gsap.registerPlugin(ScrollTrigger);

function normalizeCvHref(raw: string | undefined, locale: Locale): string {
  const trimmed = (raw || "").trim();
  if (!trimmed || trimmed === "/cv.pdf") {
    return `/${locale}/resume`;
  }
  if (trimmed.startsWith("/") || trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function AboutSection({
  locale,
  settings,
}: {
  locale: Locale;
  settings: SiteSettings;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const t = UI_COPY[locale].sections;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 92%",
          once: true,
        },
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: "power2.out",
        immediateRender: false,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const role = locale === "id" ? settings.about_role_id : settings.about_role_en;
  const bio = locale === "id" ? settings.about_bio_id : settings.about_bio_en;
  const globeTitle = locale === "id" ? settings.globe_title_id : settings.globe_title_en;
  const globeSub = locale === "id" ? settings.globe_subtitle_id : settings.globe_subtitle_en;
  const eduDegree = locale === "id" ? settings.edu_degree_id : settings.edu_degree_en;
  const eduBadge = locale === "id" ? settings.edu_badge_id : settings.edu_badge_en;
  const availBadge = locale === "id" ? settings.available_badge_id : settings.available_badge_en;
  const availEyebrow =
    locale === "id" ? settings.available_eyebrow_id : settings.available_eyebrow_en;
  const availPrefix =
    locale === "id" ? settings.available_heading_prefix_id : settings.available_heading_prefix_en;
  const availAccent =
    locale === "id" ? settings.available_heading_accent_id : settings.available_heading_accent_en;
  const quoteText = locale === "id" ? settings.quote_text_id : settings.quote_text_en;
  const cvHref = normalizeCvHref(settings.cv_url, locale);

  return (
    <section id="about" ref={sectionRef} className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="mb-10 sm:mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight section-heading-underline">
          {t.about}
        </h2>
      </div>

      {/* Row 1: 3-Column Bento matching reference screenshot (Bio | Globe | Education) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Col 1: Bio Card */}
        <div className="about-card spotlight-card rounded-3xl border border-[#801515]/45 bg-[var(--color-card)] p-6 sm:p-7 flex flex-col justify-between shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-full border-2 border-[#801515] bg-[#550000]/12 flex items-center justify-center font-extrabold text-xl text-[var(--color-primary-text)] shrink-0">
              {settings.brand_monogram}
            </div>
            <div className="min-w-0">
              <h3 className="text-xl font-black text-[var(--color-primary-text)] leading-tight">
                {settings.about_full_name}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] mt-1">
                {role}
              </p>
            </div>
          </div>
          <p className="mt-6 text-sm sm:text-[15px] text-[var(--color-text-secondary)] leading-relaxed">
            {bio}
          </p>
        </div>

        {/* Col 2: Big 3D Cobe Globe Card */}
        <div className="about-card spotlight-card rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] px-6 pt-6 pb-0 flex flex-col justify-between overflow-hidden min-h-[310px] shadow-sm">
          <div>
            <p className="text-[11px] font-semibold tracking-widest text-[var(--color-text-tertiary)] uppercase">
              {globeTitle}
            </p>
            <p className="mt-1.5 text-base font-bold text-[var(--color-text)]">{globeSub}</p>
          </div>
          <div className="-mb-12 mt-3 flex items-center justify-center">
            <CobeGlobe lat={settings.globe_lat} lng={settings.globe_lng} />
          </div>
        </div>

        {/* Col 3: Education Card */}
        <div className="about-card spotlight-card rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-7 flex flex-col justify-between min-h-[310px] shadow-sm">
          <div className="flex items-center gap-2.5 text-xs font-semibold tracking-widest text-[var(--color-text-tertiary)] uppercase">
            <span className="w-8 h-8 rounded-xl bg-[#550000]/15 text-[var(--color-primary-text)] flex items-center justify-center">
              <GraduationCap className="w-4 h-4" />
            </span>
            {t.education}
          </div>

          <div className="mt-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/80 p-4 space-y-1.5">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-sm sm:text-base font-bold text-[var(--color-text)] leading-snug">
                {settings.edu_school}
              </h3>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 shrink-0">
                {eduBadge}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--color-text-secondary)]">{eduDegree}</p>
            <p className="text-xs font-mono text-[var(--color-text-tertiary)] pt-1">
              {settings.edu_period}
            </p>
          </div>
        </div>
      </div>

      {/* Row 2: 2 Side-by-Side Cards Straddling the Huge Overlapping Clock (matching screenshot!) */}
      <div className="relative mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Card: Available for Work (clean light emerald border + tint, lg:pr-32 for clock clearance) */}
        <div className="about-card spotlight-card lg:col-span-6 rounded-3xl border border-emerald-500/35 bg-gradient-to-r from-emerald-500/10 via-[var(--color-card)] to-[var(--color-card)] p-6 sm:p-8 lg:pr-36 flex flex-col justify-between shadow-sm">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-widest text-emerald-600 dark:text-emerald-400 uppercase">
              <span
                className={`w-2 h-2 rounded-full ${
                  settings.available_for_work ? "bg-emerald-500 animate-pulse" : "bg-zinc-400"
                }`}
              />
              {availBadge}
            </span>

            <p className="mt-4 text-lg sm:text-2xl font-black tracking-tight text-[var(--color-text)]">
              {availEyebrow}
            </p>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight text-[var(--color-primary-text)] leading-tight">
              {availPrefix}
            </h3>
            <p className="font-display-serif italic text-xl sm:text-2xl font-semibold text-[var(--color-text)]">
              {availAccent}
            </p>
          </div>

          <div className="mt-6">
            <a
              href={cvHref}
              target={cvHref.startsWith("http") ? "_blank" : undefined}
              rel={cvHref.startsWith("http") ? "noreferrer" : undefined}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/20 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              {t.resume}
            </a>
          </div>
        </div>

        {/* Mobile/Tablet Clock Slot */}
        <div className="about-card lg:hidden flex items-center justify-center py-2">
          <AnalogClock />
        </div>

        {/* Desktop Huge Overlapping Centerpiece Clock */}
        <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
          <div className="pointer-events-auto">
            <AnalogClock />
          </div>
        </div>

        {/* Right Card: Quote Card (lg:pl-36 so clock sits cleanly between both cards) */}
        <div className="about-card spotlight-card lg:col-span-6 rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8 lg:pl-36 flex flex-col justify-center relative shadow-sm">
          <Quote className="w-8 h-8 text-[#801515]/25 absolute top-5 right-6" />
          <p className="font-display-serif italic text-xl sm:text-2xl font-semibold text-[var(--color-primary-text)]">
            “{quoteText}”
          </p>
          <p className="mt-3 text-xs font-bold tracking-[0.2em] text-[var(--color-text-tertiary)] uppercase">
            — {settings.quote_author}
          </p>
        </div>
      </div>

      {/* Row 3: 4-Column KPI Row */}
      <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {settings.kpis.map((kpi, idx) => {
          const label = locale === "id" ? kpi.label_id : kpi.label_en;
          return (
            <div
              key={idx}
              className="about-card spotlight-card rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 sm:p-6 flex flex-col items-center justify-center text-center relative overflow-hidden group shadow-sm"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity"
                style={{
                  background: `radial-gradient(circle at center, ${kpi.color}, transparent 70%)`,
                }}
              />
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
                <svg
                  viewBox="0 0 100 100"
                  className="absolute inset-0 w-full h-full animate-orbit-slow"
                  style={{ animationDuration: `${20 + idx * 4}s` }}
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="44"
                    fill="none"
                    stroke={kpi.color}
                    strokeWidth="1.6"
                    strokeDasharray="3 6"
                    strokeOpacity="0.65"
                  />
                </svg>
                <span
                  className="text-2xl sm:text-3xl font-black tracking-tight"
                  style={{ color: kpi.color }}
                >
                  {kpi.value}
                </span>
              </div>
              <p className="mt-3 text-xs sm:text-sm font-medium text-[var(--color-text-secondary)]">
                {label}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
