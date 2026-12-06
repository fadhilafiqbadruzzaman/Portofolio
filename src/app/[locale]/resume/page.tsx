import React from "react";
import Link from "next/link";
import { ArrowLeft, Mail, MapPin } from "lucide-react";
import { getPortfolioBundle } from "@/lib/data";
import { normalizeLocale } from "@/lib/i18n";
import { PrintResumeButton } from "@/components/pages/PrintResumeButton";

export const dynamic = "force-dynamic";

export default async function ResumePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const isId = locale === "id";
  const bundle = await getPortfolioBundle();
  const { settings, experiences, skills, projects, achievements } = bundle;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-28 sm:pt-32 pb-24">
      <div className="flex items-center justify-between gap-4 mb-8 print:hidden">
        <Link
          href={`/${locale}`}
          className="inline-flex items-center gap-2 text-xs sm:text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary-text)]"
        >
          <ArrowLeft className="w-4 h-4" />
          {isId ? "Kembali ke Portofolio" : "Back to Portfolio"}
        </Link>
        <PrintResumeButton label={isId ? "Cetak / Simpan PDF" : "Print / Save PDF"} />
      </div>

      <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-10 space-y-8 shadow-sm">
        {/* Header */}
        <div className="border-b border-[var(--color-border)] pb-6">
          <h1 className="text-2xl sm:text-4xl font-black text-[var(--color-text)]">
            {settings.about_full_name}
          </h1>
          <p className="mt-1 text-sm sm:text-base font-semibold text-[var(--color-primary-text)]">
            {isId ? settings.about_role_id : settings.about_role_en}
          </p>
          <div className="mt-3 flex flex-wrap gap-4 text-xs text-[var(--color-text-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[var(--color-primary-text)]" />
              {settings.social_email}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[var(--color-primary-text)]" />
              {isId ? settings.globe_subtitle_id : settings.globe_subtitle_en}
            </span>
          </div>
          <p className="mt-4 text-sm text-[var(--color-text-secondary)] leading-relaxed">
            {isId ? settings.about_bio_id : settings.about_bio_en}
          </p>
        </div>

        {/* Education */}
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--color-primary-text)] mb-3">
            {isId ? "Pendidikan" : "Education"}
          </h2>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="font-bold text-base text-[var(--color-text)]">{settings.edu_school}</h3>
              <p className="text-sm text-[var(--color-text-secondary)]">
                {isId ? settings.edu_degree_id : settings.edu_degree_en}
              </p>
            </div>
            <span className="text-xs font-mono text-[var(--color-text-tertiary)]">
              {settings.edu_period}
            </span>
          </div>
        </div>

        {/* Experience */}
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--color-primary-text)] mb-3">
            {isId ? "Pengalaman & Pencapaian" : "Experience & Highlights"}
          </h2>
          <div className="space-y-4">
            {experiences.map((exp) => (
              <div key={exp.id} className="border-l-2 border-[var(--color-border)] pl-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-bold text-sm text-[var(--color-text)]">
                    {isId ? exp.role_id : exp.role_en} — {exp.company}
                  </h3>
                  <span className="text-xs font-mono text-[var(--color-text-tertiary)]">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-[var(--color-text-secondary)]">
                  {isId ? exp.description_id : exp.description_en}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--color-primary-text)] mb-3">
            {isId ? "Keahlian Teknis" : "Technical Skills"}
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((sk) => (
              <span
                key={sk.id}
                className="px-3 py-1 rounded-full text-xs border border-[var(--color-border)] bg-[var(--color-bg-secondary)]"
              >
                {sk.name}
              </span>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--color-primary-text)] mb-3">
            {isId ? "Proyek Pilihan" : "Selected Projects"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {projects.slice(0, 6).map((proj) => (
              <div
                key={proj.id}
                className="rounded-2xl border border-[var(--color-border)] p-4"
              >
                <div className="font-bold text-sm text-[var(--color-text)]">{proj.title}</div>
                <div className="text-[11px] text-[var(--color-primary-text)]">{proj.period}</div>
                <p className="mt-1.5 text-xs text-[var(--color-text-secondary)]">
                  {isId ? proj.summary_id : proj.summary_en}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications / Achievements */}
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--color-primary-text)] mb-3">
            {isId ? "Sertifikasi & Penghargaan" : "Certifications & Achievements"}
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm text-[var(--color-text-secondary)]">
            {achievements.map((ach) => (
              <li key={ach.id}>
                <strong className="text-[var(--color-text)]">
                  {isId ? ach.title_id : ach.title_en}
                </strong>{" "}
                — {ach.issuer} ({ach.date_label})
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
