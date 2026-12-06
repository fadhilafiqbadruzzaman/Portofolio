"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Locale, SiteSettings, StickerItem } from "@/types/portfolio";
import { UI_COPY } from "@/lib/i18n";

export function MiscSection({
  locale,
  stickers,
  settings,
}: {
  locale: Locale;
  stickers: StickerItem[];
  settings: SiteSettings;
}) {
  const boardRef = useRef<HTMLDivElement>(null);
  const t = UI_COPY[locale].sections;
  const linkText = locale === "id" ? settings.misc_link_text_id : settings.misc_link_text_en;

  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>(() => {
    const map: Record<string, { x: number; y: number }> = {};
    stickers.forEach((s) => {
      map[s.id] = { x: s.x_percent, y: s.y_percent };
    });
    return map;
  });
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingId || !boardRef.current) return;
    const rect = boardRef.current.getBoundingClientRect();
    const xPct = Math.min(72, Math.max(4, ((e.clientX - rect.left) / rect.width) * 100 - 6));
    const yPct = Math.min(78, Math.max(6, ((e.clientY - rect.top) / rect.height) * 100 - 8));
    setPositions((prev) => ({
      ...prev,
      [draggingId]: { x: xPct, y: yPct },
    }));
  };

  return (
    <section id="misc" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="mb-8 flex items-end justify-between gap-4">
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight section-heading-underline">
          {t.misc}
        </h2>
        <span className="text-xs text-[var(--color-text-tertiary)] flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[var(--color-primary-text)]" />
          {t.miscHint}
        </span>
      </div>

      {/* Interactive Sticker Board */}
      <div
        ref={boardRef}
        onPointerMove={handlePointerMove}
        onPointerUp={() => setDraggingId(null)}
        onPointerLeave={() => setDraggingId(null)}
        className="relative w-full h-72 sm:h-80 rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] bg-dot-grid overflow-hidden select-none touch-none shadow-sm"
      >
        {stickers.map((sticker) => {
          const pos = positions[sticker.id] || { x: sticker.x_percent, y: sticker.y_percent };
          const isDragging = draggingId === sticker.id;

          return (
            <div
              key={sticker.id}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                setDraggingId(sticker.id);
              }}
              onPointerUp={() => setDraggingId(null)}
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                transform: `rotate(${sticker.rotation}deg) scale(${isDragging ? 1.08 : 1})`,
              }}
              className={`absolute cursor-grab active:cursor-grabbing transition-shadow ${
                isDragging ? "z-30 shadow-2xl" : "z-10 shadow-lg"
              }`}
            >
              {sticker.kind === "image" && sticker.image_url ? (
                <img
                  src={sticker.image_url}
                  alt={sticker.label}
                  draggable={false}
                  className="w-16 h-16 sm:w-20 sm:h-20 object-contain rounded-xl border-2 border-white bg-white/10 p-1 drop-shadow-md pointer-events-none"
                />
              ) : sticker.kind === "quote" ? (
                <div className="max-w-[170px] sm:max-w-[210px] px-3.5 py-2.5 rounded-xl bg-white text-zinc-900 border-2 border-white shadow-xl font-display-serif italic text-xs sm:text-sm font-semibold">
                  “{sticker.quote_text || sticker.label}”
                </div>
              ) : (
                <div className="px-3.5 py-1.5 rounded-full bg-white text-zinc-900 border-2 border-white shadow-xl text-xs sm:text-sm font-extrabold tracking-tight whitespace-nowrap">
                  {sticker.quote_text || sticker.label}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Link to Visitor Wall */}
      <div className="mt-5 text-center">
        <Link
          href={`/${locale}/wall`}
          className="inline-flex items-center gap-2 text-xs sm:text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary-text)] transition-colors"
        >
          <span>{linkText}</span>
          <ArrowRight className="w-3.5 h-3.5 text-[var(--color-primary-text)]" />
        </Link>
      </div>
    </section>
  );
}
