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

  return (
    <section id="about" ref={sectionRef} className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="mb-10 sm:mb-12">
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight section-heading-underline">
          {t.about}
        </h2>
      </div>

      {/* Row 1: Full-width Bio Card (matching awrs.me) */}
      <div className="about-card spotlight-card rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-12 h-12 rounded-full border-2 border-[#d4547e] bg-[#d4547e]/10 flex items-center justify-center font-bold text-sm text-[#d4547e] shadow-[0_0_20px_rgba(212,84,126,0.2)] shrink-0">
            {settings.brand_monogram}
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-[var(--color-text)]">
              {settings.about_full_name}
            </h3>
            <p className="text-xs sm:text-sm font-medium text-[#d4547e]">{role}</p>
          </div>
        </div>
        <p className="mt-5 text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed max-w-3xl">
          {bio}
        </p>
      </div>

      {/* Row 2: 2-Column Bento (Globe peeking from bottom + Education) */}
      <div className="mt-4 sm:mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {/* Globe Card */}
        <div className="about-card spotlight-card rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] px-6 pt-6 pb-0 flex flex-col justify-between overflow-hidden min-h-[250px] shadow-sm">
          <div>
            <p className="text-[11px] font-semibold tracking-widest text-[#d4547e] uppercase">
              {globeTitle}
            </p>
            <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{globeSub}</p>
          </div>
          <div className="-mb-16 sm:-mb-20 mt-2 flex items-center justify-center">
            <CobeGlobe lat={settings.globe_lat} lng={settings.globe_lng} />
          </div>
        </div>

        {/* Education Card */}
        <div className="about-card spotlight-card rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-7 flex flex-col justify-between min-h-[250px] shadow-sm">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest text-[var(--color-text-tertiary)] uppercase">
              <GraduationCap className="w-4 h-4 text-[#d4547e]" />
              {t.education}
            </div>
            <h3 className="mt-4 text-lg sm:text-xl font-bold text-[var(--color-text)]">
              {settings.edu_school}
            </h3>
            <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{eduDegree}</p>
          </div>

          <div className="mt-6 flex items-center justify-between gap-2 pt-4 border-t border-[var(--color-border)]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              {eduBadge}
            </span>
            <span className="text-xs font-mono text-[var(--color-text-tertiary)]">
              {settings.edu_period}
            </span>
          </div>
        </div>
      </div>

      {/* Row 3: Iconic Emerald Green Available Card + Overlapping Analog Clock + Quote Card */}
      <div className="mt-4 sm:mt-5">
        <div className="about-card rounded-3xl bg-gradient-to-br from-[#10b981] via-[#059669] to-[#047857] text-white p-6 sm:p-8 pb-20 sm:pb-24 relative overflow-hidden shadow-[0_16px_48px_rgba(16,185,129,0.22)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/15 blur-3xl"
          />
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider bg-white/20 backdrop-blur text-white border border-white/25">
                <span
                  className={`w-2 h-2 rounded-full ${
                    settings.available_for_work ? "bg-white animate-pulse" : "bg-white/50"
                  }`}
                />
                {availBadge}
              </span>
              <p className="mt-5 text-[11px] font-semibold tracking-widest text-emerald-100 uppercase">
                {availEyebrow}
              </p>
              <h3 className="mt-1 text-2xl sm:text-4xl font-black tracking-tight text-white">
                {availPrefix}{" "}
                <span className="font-display-serif italic font-semibold text-emerald-100">
                  {availAccent}
                </span>
              </h3>
            </div>

            <a
              href={settings.cv_url || "/cv.pdf"}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-white text-emerald-800 hover:bg-emerald-50 shadow-lg transition-transform hover:scale-105 self-start sm:self-center shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              {t.resume}
            </a>
          </div>
        </div>

        {/* Overlapping Centerpiece Live Analog Clock */}
        <div className="about-card relative z-20 -my-14 sm:-my-16 flex justify-center pointer-events-none">
          <div className="pointer-events-auto">
            <AnalogClock />
          </div>
        </div>

        {/* Quote Card */}
        <div className="about-card spotlight-card rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] px-6 sm:px-8 pt-20 sm:pt-24 pb-7 flex flex-col items-center text-center shadow-sm">
          <Quote className="w-6 h-6 text-[#d4547e]/60 mb-2" />
          <p className="font-display-serif italic text-xl sm:text-2xl text-[var(--color-text)]">
            “{quoteText}”
          </p>
          <p className="mt-2 text-[11px] font-bold tracking-[0.22em] text-[var(--color-text-tertiary)] uppercase">
            — {settings.quote_author}
          </p>
        </div>
      </div>

      {/* Row 4: 2x2 KPI Stats Container (matching screenshot) */}
      <div className="mt-4 sm:mt-5 grid grid-cols-2 gap-3 sm:gap-4">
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
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center">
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
                  className="text-xl sm:text-2xl font-black tracking-tight"
                  style={{ color: kpi.color }}
                >
                  {kpi.value}
                </span>
              </div>
              <p className="mt-2.5 text-xs sm:text-sm font-medium text-[var(--color-text-secondary)]">
                {label}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
