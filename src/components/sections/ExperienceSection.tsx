"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookOpen, Briefcase, Code2, Globe, Smartphone } from "lucide-react";
import { ExperienceItem, Locale } from "@/types/portfolio";
import { UI_COPY } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

function ExpIcon({ icon, color }: { icon: ExperienceItem["icon"]; color: string }) {
  const cls = "w-4 h-4";
  switch (icon) {
    case "code":
      return <Code2 className={cls} style={{ color }} />;
    case "book":
      return <BookOpen className={cls} style={{ color }} />;
    case "smartphone":
      return <Smartphone className={cls} style={{ color }} />;
    case "globe":
      return <Globe className={cls} style={{ color }} />;
    default:
      return <Briefcase className={cls} style={{ color }} />;
  }
}

export function ExperienceSection({
  locale,
  experiences,
}: {
  locale: Locale;
  experiences: ExperienceItem[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const t = UI_COPY[locale].sections;

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (timelineRef.current && progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { height: "0%" },
          {
            height: "100%",
            ease: "none",
            scrollTrigger: {
              trigger: timelineRef.current,
              start: "top 65%",
              end: "bottom 75%",
              scrub: 0.35,
            },
          }
        );
      }

      gsap.from(".exp-item", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 90%",
          once: true,
        },
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power2.out",
        immediateRender: false,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [experiences.length]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24"
    >
      <div className="mb-12 sm:mb-16">
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight section-heading-underline">
          {t.experience}
        </h2>
      </div>

      <div ref={timelineRef} className="relative pb-6">
        {/* Static background track spine */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-[17px] md:left-1/2 md:-translate-x-1/2 w-[2px] bg-[var(--color-border)]/70"
        />

        {/* Scroll-drawn glowing maroon progress line + leading glowing tip dot */}
        <div
          ref={progressBarRef}
          aria-hidden="true"
          className="exp-progress-line absolute top-0 left-[17px] md:left-1/2 md:-translate-x-1/2 w-[2px] bg-gradient-to-b from-[#550000]/40 via-[#801515] to-[#c83e3e]"
          style={{ height: "0%" }}
        >
          <span className="exp-tip-dot absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 rounded-full bg-[#801515] shadow-[0_0_16px_4px_rgba(128,21,21,0.75)] ring-4 ring-[#801515]/25" />
        </div>

        <div className="space-y-10 md:space-y-14">
          {experiences.map((exp, idx) => {
            const isLeft = idx % 2 === 0;
            const role = locale === "id" ? exp.role_id : exp.role_en;
            const desc = locale === "id" ? exp.description_id : exp.description_en;

            return (
              <div
                key={exp.id}
                className="exp-item relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-12 items-center"
              >
                {/* Node Circle */}
                <div
                  className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-4 md:top-1/2 md:-translate-y-1/2 w-9 h-9 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] flex items-center justify-center z-10 transition-transform duration-300 hover:scale-110"
                  style={{
                    boxShadow: `0 0 22px ${exp.color}40`,
                  }}
                >
                  <ExpIcon icon={exp.icon} color={exp.color} />
                </div>

                {/* Alternating Card */}
                <div
                  className={`spotlight-card rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 sm:p-6 shadow-sm hover:border-[#801515]/50 transition-colors ${
                    isLeft ? "md:col-start-1 md:text-right" : "md:col-start-2"
                  }`}
                >
                  <span
                    className="inline-block text-[11px] font-mono font-bold tracking-wider uppercase mb-1.5"
                    style={{ color: exp.color }}
                  >
                    {exp.period}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-[var(--color-text)]">
                    {role}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-[var(--color-primary-text)] mt-0.5">
                    {exp.company}
                    {exp.location ? ` · ${exp.location}` : ""}
                  </p>
                  {desc && (
                    <p className="mt-2.5 text-xs sm:text-sm text-[var(--color-text-secondary)] leading-relaxed">
                      {desc}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
