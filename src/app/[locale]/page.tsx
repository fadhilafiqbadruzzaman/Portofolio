import React from "react";
import { getPortfolioBundle } from "@/lib/data";
import { normalizeLocale } from "@/lib/i18n";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { GithubSection } from "@/components/sections/GithubSection";
import { MiscSection } from "@/components/sections/MiscSection";
import { CtaSection } from "@/components/sections/CtaSection";

export const dynamic = "force-dynamic";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const bundle = await getPortfolioBundle();

  return (
    <>
      <HeroSection locale={locale} settings={bundle.settings} />
      <AboutSection locale={locale} settings={bundle.settings} />
      <ExperienceSection locale={locale} experiences={bundle.experiences} />
      <SkillsSection locale={locale} skills={bundle.skills} />
      <FeaturedProjectsSection locale={locale} projects={bundle.projects} />
      <AchievementsSection locale={locale} achievements={bundle.achievements} />
      <GithubSection locale={locale} username={bundle.settings.github_username} />
      <MiscSection locale={locale} stickers={bundle.stickers} settings={bundle.settings} />
      <CtaSection locale={locale} settings={bundle.settings} />
    </>
  );
}
