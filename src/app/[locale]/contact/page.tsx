import React from "react";
import { getPortfolioBundle } from "@/lib/data";
import { normalizeLocale } from "@/lib/i18n";
import { ContactClient } from "@/components/pages/ContactClient";

export const dynamic = "force-dynamic";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const bundle = await getPortfolioBundle();

  return <ContactClient locale={locale} settings={bundle.settings} />;
}
