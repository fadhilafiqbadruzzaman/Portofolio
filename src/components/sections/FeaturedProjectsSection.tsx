"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, Eye, Layers } from "lucide-react";
import { Locale, ProjectItem } from "@/types/portfolio";
import { UI_COPY } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

function ExploreCursor({
  active,
  pressed,
  label,
  targetRef,
}: {
  active: boolean;
  pressed: boolean;
  label: string;
  targetRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    let curX = targetRef.current.x;
    let curY = targetRef.current.y;

    const tick = () => {
      curX += (targetRef.current.x - curX) * 0.22;
      curY += (targetRef.current.y - curY) * 0.22;
      if (badgeRef.current) {
        badgeRef.current.style.transform = `translate3d(${curX - 44}px, ${curY - 44}px, 0) scale(${active ? (pressed ? 0.88 : 1) : 0.4
          })`;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, pressed, targetRef]);

  const ringText = `${label} • ${label} • `;

  return (
    <div
      ref={badgeRef}
      data-explore-cursor="true"
      aria-hidden="true"
      className={`hidden md:flex fixed top-0 left-0 z-50 w-[88px] h-[88px] rounded-full pointer-events-none items-center justify-center bg-zinc-950/90 text-white border border-white/20 backdrop-blur-md shadow-[0_14px_40px_rgba(0,0,0,0.35)] transition-opacity duration-200 ${active ? "opacity-100" : "opacity-0"
        }`}
    >
      {/* Rotating Circular Text SVG */}
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full animate-orbit-slow"
        style={{ animationDuration: "10s" }}
      >
        <defs>
          <path
            id="exploreCirclePath"
            d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="8.6"
          fontWeight="700"
          letterSpacing="2.1"
        >
          <textPath href="#exploreCirclePath">{ringText}</textPath>
        </text>
      </svg>

      {/* Center Eye Icon */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border border-white/25 bg-white/10 flex items-center justify-center">
          <Eye className="w-4 h-4 text-white" />
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  locale,
  onEnter,
  onLeave,
  onMove,
  onDown,
  onUp,
}: {
  project: ProjectItem;
  index: number;
  locale: Locale;
  onEnter: (e: React.MouseEvent) => void;
  onLeave: () => void;
  onMove: (e: React.MouseEvent) => void;
  onDown: () => void;
  onUp: () => void;
}) {
  const category = locale === "id" ? project.category_id : project.category_en;
  const summary = locale === "id" ? project.summary_id : project.summary_en;
  const padded = String(index + 1).padStart(2, "0");
  const hasShots = project.screenshots && project.screenshots.length > 0;

  return (
    <Link
      href={`/${locale}/projects/${project.slug}`}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onMouseMove={onMove}
      onMouseDown={onDown}
      onMouseUp={onUp}
      className="project-card spotlight-card group relative flex flex-col justify-between rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] overflow-hidden transition-all duration-300 hover:border-[#801515]/65 shadow-sm hover:shadow-xl w-[86vw] max-w-[360px] md:w-[440px] lg:w-[480px] shrink-0 h-[490px] sm:h-[520px] snap-center p-5 sm:p-6 md:cursor-none"
    >
      <div>
        {/* Top Metadata Row matching reference image: 01 | CATEGORY | 2026 */}
        <div className="flex items-center justify-between gap-2 text-[11px] font-mono mb-4">
          <span
            className="px-2 py-0.5 rounded-full font-bold border"
            style={{
              color: project.accent_color,
              borderColor: `${project.accent_color}45`,
              backgroundColor: `${project.accent_color}14`,
            }}
          >
            {padded}
          </span>
          <span className="uppercase tracking-[0.18em] text-[var(--color-text-tertiary)] truncate">
            {category}
          </span>
          <span className="text-[var(--color-text-tertiary)] shrink-0">{project.period}</span>
        </div>

        {/* Title + Icon + Arrow */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {project.icon_url ? (
              <img
                src={project.icon_url}
                alt={project.title}
                className="w-10 h-10 rounded-xl object-cover border border-[var(--color-border)] shrink-0"
              />
            ) : (
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-md shrink-0"
                style={{ backgroundColor: project.accent_color }}
              >
                {project.title.slice(0, 2).toUpperCase()}
              </div>
            )}
            <h3 className="text-lg sm:text-xl font-bold text-[var(--color-text)] truncate">
              {project.title}
            </h3>
          </div>

          <span className="w-8 h-8 rounded-full border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-secondary)] group-hover:border-[#801515] group-hover:text-[var(--color-primary-text)] transition-colors shrink-0">
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        <p className="mt-3 text-xs sm:text-sm text-[var(--color-text-secondary)] line-clamp-2 leading-relaxed">
          {summary}
        </p>
      </div>

      {/* Bottom Rounded Showcase Area with 3 Fanned Mockups */}
      <div
        className="relative h-56 sm:h-60 w-full rounded-2xl overflow-hidden border border-[var(--color-border)] flex items-center justify-center p-4 my-4"
        style={{
          background: `linear-gradient(145deg, ${project.accent_color}24, ${project.accent_color}0a)`,
        }}
      >
        {/* Left frame */}
        <div className="w-24 sm:w-28 h-40 sm:h-44 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] shadow-lg -rotate-12 -translate-x-9 translate-y-4 overflow-hidden transition-transform duration-500 group-hover:-rotate-[15deg] group-hover:-translate-x-11">
          {hasShots && project.screenshots[1] ? (
            <img
              src={project.screenshots[1]}
              alt={`${project.title} screen 2`}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="p-2.5 space-y-2 opacity-75">
              <div className="h-2 w-10 rounded bg-[var(--color-border)]" />
              <div
                className="h-14 rounded-lg"
                style={{ backgroundColor: `${project.accent_color}25` }}
              />
              <div className="h-2 w-12 rounded bg-[var(--color-border)]" />
            </div>
          )}
        </div>

        {/* Center primary frame */}
        <div className="relative z-10 w-28 sm:w-32 h-44 sm:h-48 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] shadow-2xl overflow-hidden transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-[1.03]">
          {hasShots && project.screenshots[0] ? (
            <img
              src={project.screenshots[0]}
              alt={`${project.title} screen 1`}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="p-3 h-full flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span
                  className="w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold text-white"
                  style={{ backgroundColor: project.accent_color }}
                >
                  {project.title.slice(0, 1)}
                </span>
                <span className="w-7 h-1.5 rounded-full bg-[var(--color-border)]" />
              </div>
              <div
                className="h-20 rounded-xl border border-black/5 dark:border-white/10"
                style={{
                  background: `linear-gradient(135deg, ${project.accent_color}45, transparent)`,
                }}
              />
              <div className="space-y-1.5">
                <div className="h-2 w-full rounded bg-[var(--color-border)]" />
                <div className="h-2 w-2/3 rounded bg-[var(--color-border)]" />
              </div>
            </div>
          )}
        </div>

        {/* Right frame */}
        <div className="w-24 sm:w-28 h-40 sm:h-44 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] shadow-lg rotate-12 translate-x-9 translate-y-4 overflow-hidden transition-transform duration-500 group-hover:rotate-[15deg] group-hover:translate-x-11">
          {hasShots && project.screenshots[2] ? (
            <img
              src={project.screenshots[2]}
              alt={`${project.title} screen 3`}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="p-2.5 space-y-2 opacity-75">
              <div className="h-2 w-12 rounded bg-[var(--color-border)]" />
              <div className="grid grid-cols-2 gap-1.5">
                <div
                  className="h-10 rounded"
                  style={{ backgroundColor: `${project.accent_color}25` }}
                />
                <div className="h-10 rounded bg-[var(--color-border)]" />
              </div>
              <div className="h-2 w-10 rounded bg-[var(--color-border)]" />
            </div>
          )}
        </div>
      </div>

      {/* Bottom Tech Pills */}
      <div className="flex flex-wrap gap-1.5">
        {project.tech_stack.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-0.5 rounded-full text-[11px] font-medium border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)]"
          >
            {tech}
          </span>
        ))}
      </div>
    </Link>
  );
}

export function FeaturedProjectsSection({
  locale,
  projects,
}: {
  locale: Locale;
  projects: ProjectItem[];
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cursorTargetRef = useRef({ x: -200, y: -200 });
  const [cursorActive, setCursorActive] = useState(false);
  const [cursorPressed, setCursorPressed] = useState(false);

  const t = UI_COPY[locale].sections;
  const featured = projects.filter((p) => p.featured);
  const displayList = featured.length > 0 ? featured : projects.slice(0, 5);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const track = trackRef.current;
      const wrapper = wrapperRef.current;
      if (!track || !wrapper) return;

      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: () => `+=${Math.max(400, getScrollAmount())}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [displayList.length]);

  const handleEnter = (e: React.MouseEvent) => {
    cursorTargetRef.current = { x: e.clientX, y: e.clientY };
    setCursorActive(true);
  };

  const handleMove = (e: React.MouseEvent) => {
    cursorTargetRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleLeave = () => {
    setCursorActive(false);
    setCursorPressed(false);
  };

  return (
    <section id="projects" className="py-16 sm:py-24">
      <ExploreCursor
        active={cursorActive}
        pressed={cursorPressed}
        label={t.openToExplore}
        targetRef={cursorTargetRef}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-8 sm:mb-10 flex items-end justify-between gap-4">
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight section-heading-underline">
          {t.featuredProjects}
        </h2>
        <Link
          href={`/${locale}/projects`}
          className="text-xs sm:text-sm font-medium text-[var(--color-primary-text)] hover:underline inline-flex items-center gap-1 shrink-0"
        >
          {t.viewAllProjects}
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Mobile: Native touch swipe carousel */}
      <div className="md:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 pb-4 no-scrollbar">
        {displayList.map((proj, idx) => (
          <ProjectCard
            key={proj.id}
            project={proj}
            index={idx}
            locale={locale}
            onEnter={handleEnter}
            onLeave={handleLeave}
            onMove={handleMove}
            onDown={() => setCursorPressed(true)}
            onUp={() => setCursorPressed(false)}
          />
        ))}
        <Link
          href={`/${locale}/projects`}
          className="w-[80vw] max-w-[320px] shrink-0 h-[490px] snap-center rounded-3xl border border-dashed border-[#801515]/55 bg-[var(--color-card)] p-6 flex flex-col items-center justify-center text-center gap-4"
        >
          <div className="w-12 h-12 rounded-full bg-[#550000]/20 text-[var(--color-primary-text)] flex items-center justify-center">
            <Layers className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-[var(--color-text)]">{t.viewAllProjects}</h3>
          <p className="text-xs text-[var(--color-text-secondary)]">{t.viewAllProjectsDesc}</p>
        </Link>
      </div>

      {/* Desktop: GSAP ScrollTrigger Pinned Horizontal Track */}
      <div ref={wrapperRef} className="hidden md:block relative overflow-hidden">
        <div className="h-screen flex items-center">
          <div
            ref={trackRef}
            className="flex items-center gap-6 pl-[max(1.5rem,calc((100vw-72rem)/2))] pr-24"
          >
            {displayList.map((proj, idx) => (
              <ProjectCard
                key={proj.id}
                project={proj}
                index={idx}
                locale={locale}
                onEnter={handleEnter}
                onLeave={handleLeave}
                onMove={handleMove}
                onDown={() => setCursorPressed(true)}
                onUp={() => setCursorPressed(false)}
              />
            ))}
            <Link
              href={`/${locale}/projects`}
              className="w-[340px] h-[520px] shrink-0 rounded-3xl border border-dashed border-[#801515]/55 bg-[var(--color-card)] hover:bg-[var(--color-card-hover)] p-8 flex flex-col items-center justify-center text-center gap-4 transition-colors group shadow-sm"
            >
              <div className="w-14 h-14 rounded-full bg-[#550000]/20 text-[var(--color-primary-text)] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Layers className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-[var(--color-text)]">{t.viewAllProjects}</h3>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                {t.viewAllProjectsDesc}
              </p>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[#550000] text-white mt-2">
                {t.viewAllProjects}
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
