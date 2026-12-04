import React from "react";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/lib/data";
import { normalizeLocale } from "@/lib/i18n";
import { ProjectDetailClient } from "@/components/pages/ProjectDetailClient";

export const dynamic = "force-dynamic";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = normalizeLocale(rawLocale);
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  return <ProjectDetailClient locale={locale} project={project} />;
}
