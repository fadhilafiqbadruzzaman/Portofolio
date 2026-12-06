import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getBlogBySlug } from "@/lib/data";
import { normalizeLocale, UI_COPY } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = normalizeLocale(rawLocale);
  const post = await getBlogBySlug(slug);

  if (!post) notFound();

  const t = UI_COPY[locale].blogPage;
  const title = locale === "id" ? post.title_id : post.title_en;
  const content = locale === "id" ? post.content_id : post.content_en;

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 pt-28 sm:pt-36 pb-24">
      <Link
        href={`/${locale}/blog`}
        className="inline-flex items-center gap-2 text-xs sm:text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary-text)] transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        {t.backToBlog}
      </Link>

      <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[var(--color-text-tertiary)]">
        <span>
          {new Date(post.published_at).toLocaleDateString(
            locale === "id" ? "id-ID" : "en-US",
            { year: "numeric", month: "long", day: "numeric" }
          )}
        </span>
        <span>·</span>
        <span>
          {post.reading_minutes} {t.minRead}
        </span>
      </div>

      <h1 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight text-[var(--color-text)] leading-tight">
        {title}
      </h1>

      <div className="mt-4 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 rounded-full text-xs border border-[var(--color-border)] text-[var(--color-primary-text)]"
          >
            #{tag}
          </span>
        ))}
      </div>

      {post.cover_url && (
        <img
          src={post.cover_url}
          alt={title}
          className="mt-8 w-full max-h-96 object-cover rounded-3xl border border-[var(--color-border)]"
        />
      )}

      <div className="mt-10 space-y-5 text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed whitespace-pre-line">
        {content}
      </div>
    </article>
  );
}
