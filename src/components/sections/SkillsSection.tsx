"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2 } from "lucide-react";
import { Locale, SkillItem } from "@/types/portfolio";
import { UI_COPY } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

function SkillBrandSvg({ iconKey, color }: { iconKey: string; color: string }) {
  const k = iconKey.toLowerCase();
  if (k === "php") {
    return (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <ellipse cx="12" cy="12" rx="10" ry="6.5" fill="#777BB4" fillOpacity="0.16" stroke="#777BB4" strokeWidth="1.5" />
        <text x="12" y="14.5" textAnchor="middle" fill="#777BB4" fontSize="7.5" fontWeight="bold" fontFamily="monospace">
          PHP
        </text>
      </svg>
    );
  }
  if (k === "typescript") {
    return (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#3178C6" />
        <text x="12.5" y="16" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold" fontFamily="sans-serif">
          TS
        </text>
      </svg>
    );
  }
  if (k === "javascript") {
    return (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#F7DF1E" />
        <text x="12.5" y="16" textAnchor="middle" fill="#18181b" fontSize="9" fontWeight="bold" fontFamily="sans-serif">
          JS
        </text>
      </svg>
    );
  }
  if (k === "python") {
    return (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <path d="M12 3c-3 0-3 1.3-3 2.7V8h5v1H7.5C5 9 4 10.6 4 12.8c0 2.2 1 3.7 3.2 3.7H9v-2c0-1.5 1.2-2.8 2.8-2.8h4.4c1.3 0 2.3-1 2.3-2.3V5.7C18.5 4.2 17 3 12 3z" fill="#3776AB" />
        <path d="M12 21c3 0 3-1.3 3-2.7V16h-5v-1h6.5c2.5 0 3.5-1.6 3.5-3.8 0-2.2-1-3.7-3.2-3.7H15v2c0 1.5-1.2 2.8-2.8 2.8H7.8c-1.3 0-2.3 1-2.3 2.3v3.7C5.5 19.8 7 21 12 21z" fill="#FFD43B" />
      </svg>
    );
  }
  if (k === "java") {
    return (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="#ea2d2e" strokeWidth="1.6" strokeLinecap="round">
        <path d="M8 14c0 2.5 8 2.5 8 0M7 17.5c2.5 1.5 7.5 1.5 10 0M11 4c1.5 1.5-1.5 3 0 4.5M14.5 4.5c1.5 1.5-1.5 3 0 4.5" />
        <path d="M16 11h1.5a2 2 0 010 4H16" />
      </svg>
    );
  }
  if (k === "cpp") {
    return (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <polygon points="12,2.5 20.5,7.2 20.5,16.8 12,21.5 3.5,16.8 3.5,7.2" fill="#00599C" />
        <text x="12" y="14.5" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="bold" fontFamily="sans-serif">
          C++
        </text>
      </svg>
    );
  }
  if (k === "flutter") {
    return (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <path d="M14.5 2L4.5 12l3.1 3.1L20.7 2H14.5z" fill="#54C5F8" />
        <path d="M14.5 11.2L9.2 16.5l3.1 3.1 8.4-8.4h-6.2z" fill="#54C5F8" />
        <path d="M9.2 16.5l3.1 3.1 2.2-2.2-3.1-3.1-2.2 2.2z" fill="#01579B" />
        <path d="M12.3 19.6L14.5 22h6.2l-5.3-5.3-3.1 2.9z" fill="#29B6F6" />
      </svg>
    );
  }
  if (k === "nextjs") {
    return (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8.5 16V8l8.5 10.5M15.5 8v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (k === "react") {
    return (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="#087ea4" strokeWidth="1.4">
        <circle cx="12" cy="12" r="2" fill="#087ea4" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
      </svg>
    );
  }
  if (k === "tailwind") {
    return (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="#0284c7">
        <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C10.6 13.2 9.5 12 7 12z" />
      </svg>
    );
  }
  if (k === "supabase") {
    return (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <path d="M13.3 21.3c-.5.6-1.5.3-1.5-.5V13h7.7c.9 0 1.4 1.1.8 1.8l-7 6.5z" fill="#16a34a" />
        <path d="M10.7 2.7c.5-.6 1.5-.3 1.5.5V11H4.5c-.9 0-1.4-1.1-.8-1.8l7-6.5z" fill="#16a34a" fillOpacity="0.65" />
      </svg>
    );
  }
  if (k === "figma") {
    return (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <path d="M8.5 3h3.5v6H8.5a3 3 0 010-6z" fill="#F24E1E" />
        <path d="M12 3h3.5a3 3 0 010 6H12V3z" fill="#FF7262" />
        <path d="M12 9h3.5a3 3 0 010 6H12V9z" fill="#1ABCFE" />
        <path d="M8.5 9H12v6H8.5a3 3 0 010-6z" fill="#A259FF" />
        <path d="M8.5 15H12v3a3 3 0 11-3.5-3z" fill="#0ACF83" />
      </svg>
    );
  }
  if (k === "github") {
    return (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z"
        />
      </svg>
    );
  }
  return <Code2 className="w-7 h-7" style={{ color }} />;
}

export function SkillsSection({
  locale,
  skills,
}: {
  locale: Locale;
  skills: SkillItem[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const t = UI_COPY[locale].sections;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skill-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 92%",
          once: true,
        },
        scale: 0.94,
        opacity: 0,
        duration: 0.45,
        stagger: { amount: 0.35, from: "start" },
        ease: "power2.out",
        immediateRender: false,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="mb-10 sm:mb-12">
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight section-heading-underline">
          {t.skills}
        </h2>
      </div>

      {/* 5-column desktop grid matching awrs.me */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className="skill-card spotlight-card group relative rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 sm:p-5 flex flex-col items-center justify-center text-center gap-3 overflow-hidden shadow-sm hover:border-[#d4547e]/45 hover:-translate-y-0.5 transition-all duration-300"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-15 transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle at center, ${skill.color}, transparent 70%)`,
              }}
            />
            <div className="relative z-10 transition-transform duration-300 group-hover:scale-110">
              <SkillBrandSvg iconKey={skill.icon_key} color={skill.color} />
            </div>
            <span className="relative z-10 text-xs sm:text-sm font-medium text-[var(--color-text-secondary)] group-hover:text-[var(--color-text)] transition-colors truncate max-w-full">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
