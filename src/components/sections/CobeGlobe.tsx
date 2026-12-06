"use client";

import React, { useEffect, useRef } from "react";
import createGlobe from "cobe";
import { useTheme } from "@/components/ThemeProvider";

export function CobeGlobe({
  lat = -6.2088,
  lng = 106.8456,
}: {
  lat?: number;
  lng?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerDelta = useRef(0);
  const phiRef = useRef(0);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let rafId = 0;
    let width = canvas.offsetWidth || 300;

    const onResize = () => {
      if (canvasRef.current) {
        width = canvasRef.current.offsetWidth || 300;
      }
    };
    window.addEventListener("resize", onResize);

    const isDark = theme === "dark";
    const globe = createGlobe(canvas, {
      devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
      width: width * 2,
      height: width * 2,
      phi: 0,
      theta: 0.25,
      dark: isDark ? 1 : 0,
      diffuse: 1.2,
      mapSamples: 14000,
      mapBrightness: isDark ? 6 : 3.5,
      baseColor: isDark ? [0.16, 0.16, 0.18] : [0.85, 0.85, 0.88],
      markerColor: [0.65, 0.08, 0.08], // maroon (#550000-inspired high-contrast WebGL)
      glowColor: isDark ? [0.33, 0.04, 0.04] : [0.88, 0.65, 0.65],
      markers: [{ location: [lat, lng], size: 0.08 }],
      scale: 1.05,
    });

    const animate = () => {
      if (pointerInteracting.current === null) {
        phiRef.current += 0.0045;
      }
      globe.update({
        phi: phiRef.current + pointerDelta.current,
        width: width * 2,
        height: width * 2,
      });
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      globe.destroy();
    };
  }, [theme, lat, lng]);

  return (
    <div className="relative w-full flex items-center justify-center">
      <canvas
        ref={canvasRef}
        onPointerDown={(e) => {
          pointerInteracting.current = e.clientX - pointerDelta.current * 140;
          if (canvasRef.current) canvasRef.current.style.cursor = "grabbing";
        }}
        onPointerUp={() => {
          pointerInteracting.current = null;
          if (canvasRef.current) canvasRef.current.style.cursor = "grab";
        }}
        onPointerOut={() => {
          pointerInteracting.current = null;
          if (canvasRef.current) canvasRef.current.style.cursor = "grab";
        }}
        onPointerMove={(e) => {
          if (pointerInteracting.current !== null) {
            const delta = e.clientX - pointerInteracting.current;
            pointerDelta.current = delta / 140;
          }
        }}
        className="w-[250px] h-[250px] sm:w-[295px] sm:h-[295px] max-w-full aspect-square cursor-grab touch-pan-y"
      />
    </div>
  );
}
