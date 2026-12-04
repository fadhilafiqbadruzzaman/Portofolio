import React from "react";
import { getPortfolioBundle } from "@/lib/data";
import { normalizeLocale } from "@/lib/i18n";
import { FloatingNavbar } from "@/components/FloatingNavbar";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const bundle = await getPortfolioBundle();

  return (
    <div className="min-h-screen flex flex-col">
      <FloatingNavbar
        locale={locale}
        projects={bundle.projects}
        settings={bundle.settings}
      />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} settings={bundle.settings} />
    </div>
  );
}
