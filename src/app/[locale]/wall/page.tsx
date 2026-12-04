import React from "react";
import { getPortfolioBundle } from "@/lib/data";
import { normalizeLocale } from "@/lib/i18n";
import { WallClient } from "@/components/pages/WallClient";

export const dynamic = "force-dynamic";

export default async function WallPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const bundle = await getPortfolioBundle();

  return (
    <WallClient
      locale={locale}
      initialPins={bundle.boardPins}
      supabaseConnected={bundle.supabaseConnected}
    />
  );
}
