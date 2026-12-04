import React from "react";
import { normalizeLocale } from "@/lib/i18n";

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const isId = locale === "id";

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-28 sm:pt-36 pb-24 space-y-6">
      <h1 className="text-3xl sm:text-4xl font-black text-[var(--color-text)]">
        {isId ? "Syarat Penggunaan" : "Terms of Use"}
      </h1>
      <p className="text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
        {isId
          ? "Seluruh karya, proyek, tulisan, dan aset visual pada situs ini adalah milik pemilik portofolio. Pengunjung diharapkan menjaga kesopanan saat meninggalkan gambar atau catatan di Visitor Wall."
          : "All projects, articles, and visual assets showcased on this website belong to the portfolio owner. Visitors agree to keep Visitor Wall submissions respectful."}
      </p>
    </div>
  );
}
