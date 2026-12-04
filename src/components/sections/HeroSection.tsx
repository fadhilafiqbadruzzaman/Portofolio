"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Locale, SiteSettings } from "@/types/portfolio";

export function HeroSection({
  locale,
  settings,
}: {
  locale: Locale;
  settings: SiteSettings;
}) {
  const containerRef = useRef<HTMLElement>(null);
  const beamsLayerRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
      });
    }, containerRef);

    const onMouseMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;

      if (beamsLayerRef.current) {
        gsap.to(beamsLayerRef.current, {
          x: nx * 28,
          y: ny * 20,
          duration: 0.8,
          ease: "power2.out",
        });
      }
      if (orbRef.current) {
        gsap.to(orbRef.current, {
          x: nx * 90,
          y: ny * 70,
          duration: 1.1,
          ease: "power2.out",
        });
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      ctx.revert();
    };
  }, []);

  const eyebrow = locale === "id" ? settings.hero_eyebrow_id : settings.hero_eyebrow_en;
  const subtitle = locale === "id" ? settings.hero_subtitle_id : settings.hero_subtitle_en;
  const topItems = locale === "id" ? settings.marquee_top_id : settings.marquee_top_en;
  const bottomItems = locale === "id" ? settings.marquee_bottom_id : settings.marquee_bottom_en;

  const renderMarqueeTrack = (items: string[], keyPrefix: string) => (
    <div className="flex items-center gap-6 pr-6 shrink-0">
      {items.map((item, idx) => (
        <span key={`${keyPrefix}-${idx}`} className="inline-flex items-center gap-6 whitespace-nowrap">
          <span>{item}</span>
          <span className="text-[10px] opacity-80">◆</span>
        </span>
      ))}
    </div>
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-[90vh] sm:min-h-screen flex flex-col justify-between pt-28 pb-10 overflow-hidden"
    >
      {/* Background Curved SVG Beams with Mouse Parallax */}
      <div
        ref={beamsLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 overflow-hidden will-change-transform"
      >
        <svg
          viewBox="-380 -650 1470 1530"
          className="w-full h-full opacity-45 dark:opacity-55"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="beams-radial" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#d4547e" stopOpacity="0.6" />
              <stop offset="55%" stopColor="var(--beams-line-color)" stopOpacity="0.22" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>
          </defs>
          {[-260, -140, -20, 100, 220, 340, 460].map((offset, i) => (
            <g key={i}>
              <path
                d={`M ${-360 + offset} -600 Q ${220 + offset * 0.4} 80 ${860 + offset} 820`}
                stroke="url(#beams-radial)"
                strokeWidth="1.2"
              />
              <path
                d={`M ${-360 + offset} -600 Q ${220 + offset * 0.4} 80 ${860 + offset} 820`}
                stroke="#d4547e"
                strokeWidth="1.6"
                strokeOpacity="0.55"
                className="animate-beam"
                style={{ animationDelay: `${i * 0.9}s` }}
              />
            </g>
          ))}
        </svg>

        {/* Mouse-reactive Radial Ambient Glow */}
        <div
          ref={orbRef}
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[640px] h-[340px] sm:h-[440px] rounded-full bg-[#d4547e]/14 blur-[120px] will-change-transform"
        />

        {/* Floating accent dots */}
        <span
          className="absolute top-[24%] left-[18%] w-2 h-2 rounded-full bg-[#d4547e]/50"
          style={{ animation: "float-dot 5s ease-in-out infinite" }}
        />
        <span
          className="absolute top-[36%] right-[20%] w-2 h-2 rounded-full bg-[#f0adc3]/60"
          style={{ animation: "float-dot 6.5s ease-in-out infinite 1s" }}
        />
        <span
          className="absolute bottom-[32%] left-[28%] w-1.5 h-1.5 rounded-full bg-sky-400/50"
          style={{ animation: "float-dot 7s ease-in-out infinite 2s" }}
        />
      </div>

      {/* Center Hero Title */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 max-w-5xl mx-auto">
        <p className="hero-stagger text-xs sm:text-sm font-semibold tracking-[0.35em] text-[var(--color-text-secondary)] uppercase">
          {eyebrow}
        </p>

        <div className="hero-stagger my-4 w-16 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#d4547e] to-transparent shadow-[0_0_12px_#d4547e]" />

        <h1 className="hero-stagger text-[clamp(3rem,11.5vw,7.5rem)] font-black leading-[0.95] tracking-tighter hero-gradient-text select-none break-words max-w-full">
          {settings.hero_name}
        </h1>

        <p className="hero-stagger mt-5 text-sm sm:text-lg md:text-xl text-[var(--color-text-secondary)] max-w-xl leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* Two Crossed Infinite-Scrolling Marquee Ribbons */}
      <div className="relative z-10 mt-10 sm:mt-14 w-full overflow-hidden py-6 select-none">
        {/* Ribbon 1: Pink/Crimson Gradient */}
        <div className="relative -rotate-2 scale-[1.03] bg-gradient-to-r from-[#b83260] via-[#d4547e] to-[#b83260] text-white py-2.5 sm:py-3 shadow-[0_8px_30px_rgba(212,84,126,0.28)] border-y border-white/20">
          <div className="animate-marquee text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase">
            {renderMarqueeTrack(topItems, "t1")}
            {renderMarqueeTrack(topItems, "t2")}
          </div>
        </div>

        {/* Ribbon 2: Crisp Card White / Contrast */}
        <div className="relative rotate-2 -mt-2 scale-[1.03] bg-[var(--color-card)] text-[var(--color-text)] py-2.5 sm:py-3 border-y border-[var(--color-border)] shadow-md">
          <div className="animate-marquee-reverse text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[var(--color-text-secondary)]">
            {renderMarqueeTrack(bottomItems, "b1")}
            {renderMarqueeTrack(bottomItems, "b2")}
          </div>
        </div>
      </div>
    </section>
  );
}
