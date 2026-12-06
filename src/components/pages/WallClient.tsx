"use client";

import React, { useRef, useState } from "react";
import { Eraser, Paintbrush, Plus, RotateCcw, X } from "lucide-react";
import { BoardPin, Locale } from "@/types/portfolio";
import { UI_COPY } from "@/lib/i18n";

const BRUSH_COLORS = ["#550000", "#c83e3e", "#3b82f6", "#10b981", "#f59e0b", "#ffffff"];

export function WallClient({
  locale,
  initialPins,
  supabaseConnected,
}: {
  locale: Locale;
  initialPins: BoardPin[];
  supabaseConnected: boolean;
}) {
  const t = UI_COPY[locale].wallPage;
  const [pins, setPins] = useState<BoardPin[]>(initialPins);
  const [modalOpen, setModalOpen] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [drawing, setDrawing] = useState(false);
  const [brushColor, setBrushColor] = useState("#550000");
  const [brushSize, setBrushSize] = useState(4);
  const [hasStroke, setHasStroke] = useState(false);
  const [history, setHistory] = useState<ImageData[]>([]);

  const [authorName, setAuthorName] = useState("");
  const [authorHandle, setAuthorHandle] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    setHistory((prev) => [...prev.slice(-10), ctx.getImageData(0, 0, canvas.width, canvas.height)]);

    const { x, y } = getCoords(e);
    ctx.strokeStyle = brushColor;
    ctx.lineWidth = brushSize;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    setDrawing(true);
    setHasStroke(true);
  };

  const drawMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDraw = () => {
    setDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasStroke(false);
    setHistory([]);
  };

  const undoCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || history.length === 0) return;
    const prev = history[history.length - 1];
    ctx.putImageData(prev, 0, 0);
    setHistory((h) => h.slice(0, -1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (!authorName.trim()) return;

    setSubmitting(true);
    try {
      const drawingDataUrl = hasStroke && canvasRef.current ? canvasRef.current.toDataURL("image/png") : "";
      const res = await fetch("/api/wall", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author_name: authorName,
          author_handle: authorHandle,
          note,
          color: brushColor,
          drawing_data_url: drawingDataUrl,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error || "Failed to submit pin.");
      } else if (json.pin) {
        setPins((prev) => [json.pin, ...prev]);
        setModalOpen(false);
        setAuthorName("");
        setAuthorHandle("");
        setNote("");
        clearCanvas();
      }
    } catch {
      setErrorMsg("Network error.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-28 sm:pt-36 pb-24">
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

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-[#550000] text-white hover:bg-[#750000] shadow-[0_0_20px_rgba(85,0,0,0.45)] transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          {t.pinSomething}
        </button>
      </div>

      {!supabaseConnected && (
        <div className="mt-6 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-300">
          Preview mode: connect Supabase in <code>.env.local</code> so visitor drawings persist in PostgreSQL & Storage.
        </div>
      )}

      {/* Pins Grid */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {pins.map((pin) => (
          <div
            key={pin.id}
            className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 flex flex-col justify-between hover:border-[#801515]/50 transition-colors"
          >
            <div className="h-44 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] bg-dot-grid flex items-center justify-center overflow-hidden p-3">
              {pin.drawing_url ? (
                <img
                  src={pin.drawing_url}
                  alt={pin.author_name}
                  className="max-h-full max-w-full object-contain"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-center">
                  <Paintbrush className="w-6 h-6" style={{ color: pin.color }} />
                  <p className="text-xs italic text-[var(--color-text-secondary)] max-w-[200px]">
                    “{pin.note || "Signed the wall"}”
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                  style={{ backgroundColor: pin.color || "#550000" }}
                >
                  {pin.author_name.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[var(--color-text)] truncate">
                    {pin.author_name}
                  </div>
                  {pin.author_handle && (
                    <div className="text-[11px] text-[var(--color-text-tertiary)] truncate">
                      {pin.author_handle}
                    </div>
                  )}
                </div>
              </div>
              <span className="text-[10px] font-mono text-[var(--color-text-tertiary)] shrink-0">
                {new Date(pin.created_at).toLocaleDateString()}
              </span>
            </div>

            {pin.note && pin.drawing_url && (
              <p className="mt-3 text-xs text-[var(--color-text-secondary)] border-t border-[var(--color-border)] pt-2.5">
                {pin.note}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Draw Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 sm:p-6 shadow-2xl max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-[var(--color-text)]">{t.pinSomething}</h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-[var(--color-bg-tertiary)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Drawing Canvas */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-1.5">
                    {BRUSH_COLORS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setBrushColor(c)}
                        className={`w-6 h-6 rounded-full border-2 transition-transform ${
                          brushColor === c ? "scale-110 border-white" : "border-transparent"
                        }`}
                        style={{ backgroundColor: c }}
                        aria-label={`Color ${c}`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min={2}
                      max={12}
                      value={brushSize}
                      onChange={(e) => setBrushSize(Number(e.target.value))}
                      className="w-16 accent-[#801515]"
                    />
                    <button
                      type="button"
                      onClick={undoCanvas}
                      className="p-1.5 rounded-lg border border-[var(--color-border)] text-xs hover:border-[#801515]"
                      title={t.undo}
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={clearCanvas}
                      className="p-1.5 rounded-lg border border-[var(--color-border)] text-xs hover:border-[#801515]"
                      title={t.clear}
                    >
                      <Eraser className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <canvas
                  ref={canvasRef}
                  width={460}
                  height={240}
                  onPointerDown={startDraw}
                  onPointerMove={drawMove}
                  onPointerUp={stopDraw}
                  onPointerCancel={stopDraw}
                  className="w-full h-48 sm:h-56 rounded-2xl border border-[var(--color-border)] bg-[#0b0b0d] touch-none cursor-crosshair"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  required
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder={t.yourName}
                  className="px-3.5 py-2.5 rounded-xl text-sm border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text)] focus:outline-none focus:border-[#801515]"
                />
                <input
                  value={authorHandle}
                  onChange={(e) => setAuthorHandle(e.target.value)}
                  placeholder={t.yourHandle}
                  className="px-3.5 py-2.5 rounded-xl text-sm border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text)] focus:outline-none focus:border-[#801515]"
                />
              </div>

              <input
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={t.notePlaceholder}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text)] focus:outline-none focus:border-[#801515]"
              />

              {errorMsg && <p className="text-xs text-rose-400">{errorMsg}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-full text-sm font-semibold bg-[#550000] text-white hover:bg-[#750000] disabled:opacity-60 transition-colors"
              >
                {submitting ? t.submitting : t.submitPin}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
