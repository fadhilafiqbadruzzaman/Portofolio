import React from "react";
import { getPortfolioBundle } from "@/lib/data";
import { normalizeLocale } from "@/lib/i18n";
import { BlogListClient } from "@/components/pages/BlogListClient";

export const dynamic = "force-dynamic";

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const bundle = await getPortfolioBundle();

  return <BlogListClient locale={locale} posts={bundle.blogPosts} />;
}
