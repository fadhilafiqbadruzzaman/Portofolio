"use client";

import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function AnalogClock() {
  const [now, setNow] = useState<Date | null>(null);
  const [city, setCity] = useState("LOCAL");

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setNow(new Date());
      try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const part = tz.split("/").pop()?.replace(/_/g, " ").toUpperCase();
        if (part) setCity(part);
      } catch {
        setCity("LOCAL");
      }
    });

    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(timer);
    };
  }, []);

  const hours = now ? now.getHours() : 12;
  const minutes = now ? now.getMinutes() : 0;
  const seconds = now ? now.getSeconds() : 0;
  const isNight = hours < 6 || hours >= 18;

  const secDeg = seconds * 6;
  const minDeg = minutes * 6 + seconds * 0.1;
  const hourDeg = ((hours % 12) + minutes / 60) * 30;

  const dateLabel = now
    ? now.toLocaleDateString("en-US", { weekday: "short", day: "numeric" }).toUpperCase()
    : "TODAY";

  return (
    <div className="relative flex items-center justify-center">
      <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] shadow-[0_0_40px_rgba(212,84,126,0.18)] flex items-center justify-center">
        <svg viewBox="0 0 120 120" className="w-full h-full p-2">
          {/* Outer subtle ring */}
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="var(--color-border)"
            strokeWidth="1"
          />
          {/* Hour ticks */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = (60 + Math.sin(angle) * 45).toFixed(2);
            const y1 = (60 - Math.cos(angle) * 45).toFixed(2);
            const x2 = (60 + Math.sin(angle) * 50).toFixed(2);
            const y2 = (60 - Math.cos(angle) * 50).toFixed(2);
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={i % 3 === 0 ? "#d4547e" : "var(--color-text-tertiary)"}
                strokeWidth={i % 3 === 0 ? "2" : "1"}
                strokeLinecap="round"
              />
            );
          })}

          {/* Hour hand */}
          <line
            x1="60"
            y1="60"
            x2="60"
            y2="34"
            stroke="var(--color-text)"
            strokeWidth="3"
            strokeLinecap="round"
            transform={`rotate(${hourDeg} 60 60)`}
          />

          {/* Minute hand */}
          <line
            x1="60"
            y1="60"
            x2="60"
            y2="22"
            stroke="var(--color-text-secondary)"
            strokeWidth="2"
            strokeLinecap="round"
            transform={`rotate(${minDeg} 60 60)`}
          />

          {/* Second hand */}
          <line
            x1="60"
            y1="66"
            x2="60"
            y2="18"
            stroke="#d4547e"
            strokeWidth="1.2"
            strokeLinecap="round"
            transform={`rotate(${secDeg} 60 60)`}
          />
          <circle cx="60" cy="60" r="3" fill="#d4547e" />
        </svg>

        {/* City & Date pill */}
        <div className="absolute bottom-4 inset-x-0 flex flex-col items-center pointer-events-none">
          <div className="flex items-center gap-1 text-[9px] font-bold tracking-widest text-[var(--color-text-tertiary)]">
            {isNight ? (
              <Moon className="w-2.5 h-2.5 text-[#e07a9c]" />
            ) : (
              <Sun className="w-2.5 h-2.5 text-amber-400" />
            )}
            <span className="max-w-[78px] truncate">{city}</span>
          </div>
          <span className="text-[9px] font-mono text-[var(--color-text-secondary)]">
            {dateLabel}
          </span>
        </div>
      </div>
    </div>
  );
}
