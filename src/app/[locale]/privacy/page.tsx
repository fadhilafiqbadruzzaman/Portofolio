import React from "react";
import { normalizeLocale } from "@/lib/i18n";

export default async function PrivacyPage({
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
        {isId ? "Kebijakan Privasi" : "Privacy Policy"}
      </h1>
      <p className="text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
        {isId
          ? "Situs portofolio ini hanya menyimpan data yang kamu kirimkan secara sukarela melalui formulir kontak atau papan gambar Visitor Wall. Tidak ada pelacak iklan pihak ketiga."
          : "This portfolio only stores information you voluntarily submit via the contact form or the public Visitor Wall. No third-party ad trackers are used."}
      </p>
    </div>
  );
}
