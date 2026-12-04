import React from "react";
import { getPortfolioBundle } from "@/lib/data";
import { normalizeLocale } from "@/lib/i18n";
import { ProjectsGalleryClient } from "@/components/pages/ProjectsGalleryClient";

export const dynamic = "force-dynamic";

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const bundle = await getPortfolioBundle();

  return <ProjectsGalleryClient locale={locale} projects={bundle.projects} />;
}
