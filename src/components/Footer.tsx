import React from "react";
import Link from "next/link";
import { Locale, SiteSettings } from "@/types/portfolio";
import { UI_COPY } from "@/lib/i18n";
import { BrandLogo } from "@/components/BrandLogo";

export function Footer({
  locale,
  settings,
}: {
  locale: Locale;
  settings: SiteSettings;
}) {
  const t = UI_COPY[locale];
  const quote = locale === "id" ? settings.footer_quote_id : settings.footer_quote_en;

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg)] relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[var(--color-border)]">
          {/* Brand + Quote */}
          <div className="md:col-span-5 space-y-4">
            <Link href={`/${locale}`} className="inline-flex items-center gap-3">
              <BrandLogo monogram={settings.brand_monogram} />
              <span className="font-semibold text-sm tracking-wide text-[var(--color-text)]">
                {settings.about_full_name}
              </span>
            </Link>
            <p className="font-display-serif italic text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed max-w-sm">
              {quote}
            </p>
          </div>

          {/* 3 Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs sm:text-sm">
            <div className="space-y-3">
              <p className="text-[11px] font-semibold tracking-widest text-[var(--color-text-tertiary)] uppercase">
                {t.footer.links}
              </p>
              <ul className="space-y-2 text-[var(--color-text-secondary)]">
                <li>
                  <Link href={`/${locale}`} className="hover:text-[var(--color-primary-text)] transition-colors">
                    {t.nav.home}
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/${locale}/projects`}
                    className="hover:text-[var(--color-primary-text)] transition-colors"
                  >
                    {t.nav.projects}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/blog`} className="hover:text-[var(--color-primary-text)] transition-colors">
                    {t.nav.blog}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/wall`} className="hover:text-[var(--color-primary-text)] transition-colors">
                    {t.nav.wall}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-[11px] font-semibold tracking-widest text-[var(--color-text-tertiary)] uppercase">
                {t.footer.legal}
              </p>
              <ul className="space-y-2 text-[var(--color-text-secondary)]">
                <li>
                  <Link
                    href={`/${locale}/privacy`}
                    className="hover:text-[var(--color-primary-text)] transition-colors"
                  >
                    {t.footer.privacy}
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/${locale}/terms`}
                    className="hover:text-[var(--color-primary-text)] transition-colors"
                  >
                    {t.footer.terms}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-[11px] font-semibold tracking-widest text-[var(--color-text-tertiary)] uppercase">
                {t.footer.social}
              </p>
              <ul className="space-y-2 text-[var(--color-text-secondary)]">
                <li>
                  <a
                    href={settings.social_github}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--color-primary-text)] transition-colors"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={settings.social_linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--color-primary-text)] transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${settings.social_email}`}
                    className="hover:text-[var(--color-primary-text)] transition-colors"
                  >
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--color-text-tertiary)]">
          <p>
            © {new Date().getFullYear()} {settings.copyright_name}. {t.footer.rights}
          </p>
          <p className="text-[11px]">Built with Next.js · Tailwind v4 · GSAP · Supabase</p>
        </div>
      </div>
    </footer>
  );
}
