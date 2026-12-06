"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Rss, Search } from "lucide-react";
import { BlogPost, Locale } from "@/types/portfolio";
import { UI_COPY } from "@/lib/i18n";

export function BlogListClient({
  locale,
  posts,
}: {
  locale: Locale;
  posts: BlogPost[];
}) {
  const t = UI_COPY[locale].blogPage;
  const [selectedTag, setSelectedTag] = useState<string>("ALL");
  const [query, setQuery] = useState("");

  const allTags = useMemo(() => {
    const s = new Set<string>();
    posts.forEach((p) => p.tags.forEach((tag) => s.add(tag)));
    return Array.from(s);
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const matchesTag = selectedTag === "ALL" || p.tags.includes(selectedTag);
      const title = (locale === "id" ? p.title_id : p.title_en).toLowerCase();
      const excerpt = (locale === "id" ? p.excerpt_id : p.excerpt_en).toLowerCase();
      const matchesQuery = !q || title.includes(q) || excerpt.includes(q);
      return matchesTag && matchesQuery;
    });
  }, [posts, selectedTag, query, locale]);

  const featured = filtered.find((p) => p.featured) || filtered[0];
  const rest = filtered.filter((p) => p.id !== featured?.id);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-28 sm:pt-36 pb-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.25em] text-[var(--color-primary-text)] uppercase">
            {t.eyebrow}
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-black tracking-tight text-[var(--color-text)]">
            {t.titlePrefix}{" "}
            <span className="font-display-serif italic font-semibold text-[var(--color-primary-text)]">
              {t.titleAccent}
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[var(--color-text-secondary)]">
            {t.subtitle}
          </p>
        </div>

        <a
          href="/feed.xml"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text-secondary)] hover:text-[var(--color-primary-text)] self-start sm:self-auto"
        >
          <Rss className="w-3.5 h-3.5 text-[var(--color-primary-text)]" />
          RSS Feed
        </a>
      </div>

      {/* Search & Tag Filter */}
      <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedTag("ALL")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              selectedTag === "ALL"
                ? "bg-[#550000] text-white border-[#801515]"
                : "border-[var(--color-border)] text-[var(--color-text-secondary)]"
            }`}
          >
            {t.allPosts} ({posts.length})
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                selectedTag === tag
                  ? "bg-[#550000] text-white border-[#801515]"
                  : "border-[var(--color-border)] text-[var(--color-text-secondary)]"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="relative sm:w-64">
          <Search className="w-4 h-4 text-[var(--color-text-tertiary)] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full pl-9 pr-3 py-2 rounded-full text-xs border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text)] focus:outline-none focus:border-[#801515]"
          />
        </div>
      </div>

      {/* Featured Card */}
      {featured && (
        <Link
          href={`/${locale}/blog/${featured.slug}`}
          className="mt-8 block rounded-3xl border border-[#801515]/35 bg-[var(--color-card)] p-6 sm:p-8 hover:bg-[var(--color-card-hover)] transition-colors group"
        >
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <span className="px-2.5 py-0.5 rounded-full bg-[#550000]/15 text-[var(--color-primary-text)] font-semibold">
              {t.featured}
            </span>
            <span className="text-[var(--color-text-tertiary)]">
              {new Date(featured.published_at).toLocaleDateString(
                locale === "id" ? "id-ID" : "en-US",
                { year: "numeric", month: "short", day: "numeric" }
              )}
            </span>
            <span className="text-[var(--color-text-tertiary)]">
              · {featured.reading_minutes} {t.minRead}
            </span>
          </div>
          <h2 className="mt-4 text-xl sm:text-3xl font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary-text)] transition-colors">
            {locale === "id" ? featured.title_id : featured.title_en}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--color-text-secondary)] max-w-3xl leading-relaxed">
            {locale === "id" ? featured.excerpt_id : featured.excerpt_en}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {featured.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-full text-[11px] border border-[var(--color-border)] text-[var(--color-text-secondary)]"
              >
                #{tag}
              </span>
            ))}
          </div>
        </Link>
      )}

      {/* Rest Grid */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        {rest.map((post) => (
          <Link
            key={post.id}
            href={`/${locale}/blog/${post.slug}`}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 hover:border-[#801515]/50 transition-colors flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-[var(--color-text-tertiary)]">
                <span>
                  {new Date(post.published_at).toLocaleDateString(
                    locale === "id" ? "id-ID" : "en-US",
                    { year: "numeric", month: "short", day: "numeric" }
                  )}
                </span>
                <ArrowUpRight className="w-4 h-4 group-hover:text-[var(--color-primary-text)] transition-colors" />
              </div>
              <h3 className="mt-3 text-lg font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary-text)] transition-colors">
                {locale === "id" ? post.title_id : post.title_en}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[var(--color-text-secondary)] line-clamp-3">
                {locale === "id" ? post.excerpt_id : post.excerpt_en}
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-full text-[11px] border border-[var(--color-border)] text-[var(--color-text-tertiary)]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
