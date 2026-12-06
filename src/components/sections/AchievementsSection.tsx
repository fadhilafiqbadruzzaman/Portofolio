"use client";

import React from "react";
import { Award, Lightbulb, Medal, Rocket, Trophy } from "lucide-react";
import { AchievementItem, Locale } from "@/types/portfolio";
import { UI_COPY } from "@/lib/i18n";

function AchIcon({ icon, color }: { icon: AchievementItem["icon"]; color: string }) {
  const cls = "w-6 h-6";
  switch (icon) {
    case "trophy":
      return <Trophy className={cls} style={{ color }} />;
    case "lightbulb":
      return <Lightbulb className={cls} style={{ color }} />;
    case "rocket":
      return <Rocket className={cls} style={{ color }} />;
    case "medal":
      return <Medal className={cls} style={{ color }} />;
    default:
      return <Award className={cls} style={{ color }} />;
  }
}

export function AchievementsSection({
  locale,
  achievements,
}: {
  locale: Locale;
  achievements: AchievementItem[];
}) {
  const t = UI_COPY[locale].sections;

  return (
    <section id="achievements" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="mb-10 sm:mb-12">
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight section-heading-underline">
          {t.achievements}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {achievements.map((ach, idx) => {
          const title = locale === "id" ? ach.title_id : ach.title_en;
          const desc = locale === "id" ? ach.description_id : ach.description_en;
          const isLastOdd =
            achievements.length % 2 === 1 && idx === achievements.length - 1;

          return (
            <div
              key={ach.id}
              className={`relative rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 sm:p-6 overflow-hidden hover:bg-[var(--color-card-hover)] transition-colors ${
                isLastOdd ? "md:col-span-2 md:max-w-xl md:mx-auto md:w-full" : ""
              }`}
            >
              {/* Subtle floating particles for highlighted #1 achievement */}
              {ach.has_particles && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                  <span
                    className="absolute top-5 right-8 w-1.5 h-1.5 rounded-full"
                    style={{
                      backgroundColor: ach.color,
                      animation: "achievement-particle-float 3.2s ease-in-out infinite",
                    }}
                  />
                  <span
                    className="absolute bottom-6 right-16 w-1 h-1 rounded-full"
                    style={{
                      backgroundColor: ach.color,
                      animation: "achievement-particle-float 4s ease-in-out infinite 0.8s",
                    }}
                  />
                  <span
                    className="absolute top-12 right-20 w-1 h-1 rounded-full"
                    style={{
                      backgroundColor: ach.color,
                      animation: "achievement-particle-float 2.8s ease-in-out infinite 1.4s",
                    }}
                  />
                </div>
              )}

              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-2xl shrink-0 flex items-center justify-center border"
                  style={{
                    borderColor: `${ach.color}40`,
                    backgroundColor: `${ach.color}15`,
                    boxShadow: `0 0 24px ${ach.color}25`,
                  }}
                >
                  <AchIcon icon={ach.icon} color={ach.color} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-mono font-semibold text-[var(--color-text-tertiary)] uppercase">
                      {ach.issuer}
                    </span>
                    <span
                      className="text-[11px] font-mono font-semibold"
                      style={{ color: ach.color }}
                    >
                      {ach.date_label}
                    </span>
                  </div>

                  <h3 className="mt-1 text-base sm:text-lg font-bold text-[var(--color-text)] leading-snug">
                    {title}
                  </h3>
                  {desc && (
                    <p className="mt-2 text-xs sm:text-sm text-[var(--color-text-secondary)] leading-relaxed">
                      {desc}
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
