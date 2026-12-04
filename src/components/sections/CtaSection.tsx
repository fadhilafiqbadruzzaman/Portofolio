import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Locale, SiteSettings } from "@/types/portfolio";
import { UI_COPY } from "@/lib/i18n";

export function CtaSection({
  locale,
  settings,
}: {
  locale: Locale;
  settings: SiteSettings;
}) {
  const t = UI_COPY[locale].sections;
  const eyebrow = locale === "id" ? settings.cta_eyebrow_id : settings.cta_eyebrow_en;
  const prefix = locale === "id" ? settings.cta_title_prefix_id : settings.cta_title_prefix_en;
  const accent = locale === "id" ? settings.cta_title_accent_id : settings.cta_title_accent_en;
  const subtitle = locale === "id" ? settings.cta_subtitle_id : settings.cta_subtitle_en;
  const avail = locale === "id" ? settings.cta_availability_id : settings.cta_availability_en;

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-20 sm:pb-28">
      {/* Section Header matching awrs.me screenshot */}
      <div className="mb-8 sm:mb-10">
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight section-heading-underline">
          {eyebrow}
        </h2>
      </div>

      <div className="spotlight-card relative rounded-3xl border border-[#d4547e]/25 bg-[var(--color-card)] p-8 sm:p-14 text-center overflow-hidden shadow-[0_12px_50px_rgba(212,84,126,0.12)]">
        {/* Aurora Drift Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[280px] rounded-full bg-gradient-to-r from-[#d4547e]/25 via-[#f0adc3]/30 to-[#d4547e]/20 blur-[80px] animate-aurora"
        />

        <div className="relative z-10 max-w-2xl mx-auto">
          <h3 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-[var(--color-text)] leading-tight">
            {prefix}{" "}
            <span className="hero-gradient-text">{accent}</span>
          </h3>

          <p className="mt-3 text-sm sm:text-base font-semibold tracking-[0.18em] uppercase text-[var(--color-text-secondary)]">
            {subtitle}
          </p>

          <div className="mt-8">
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-[#d4547e] text-white hover:bg-[#a83d62] shadow-[0_8px_24px_rgba(212,84,126,0.35)] transition-all hover:scale-105"
            >
              {t.getInTouch}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <p className="mt-6 text-xs text-[var(--color-text-tertiary)]">{avail}</p>
        </div>
      </div>
    </section>
  );
}
