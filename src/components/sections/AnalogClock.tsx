"use client";

import React, { useEffect, useState } from "react";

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

  const secDeg = Number((seconds * 6).toFixed(2));
  const minDeg = Number((minutes * 6 + seconds * 0.1).toFixed(2));
  const hourDeg = Number((((hours % 12) + minutes / 60) * 30).toFixed(2));

  const dayStr = now
    ? now.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase()
    : "DAY";
  const dateNum = now ? String(now.getDate()) : "--";

  return (
    <div className="relative flex items-center justify-center">
      <div className="relative w-48 h-48 sm:w-60 sm:h-60 rounded-full border-4 border-zinc-200/90 dark:border-zinc-700/80 bg-gradient-to-b from-white to-zinc-100 dark:from-zinc-900 dark:to-zinc-950 shadow-[0_18px_50px_rgba(0,0,0,0.16)] dark:shadow-[0_18px_50px_rgba(0,0,0,0.7)] flex items-center justify-center">
        <svg viewBox="0 0 200 200" className="w-full h-full p-1.5">
          {/* Subtle inner dial ring */}
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke="var(--color-border)"
            strokeWidth="1"
          />

          {/* 60 subtle minute ticks */}
          {Array.from({ length: 60 }).map((_, i) => {
            if (i % 5 === 0) return null;
            const angle = (i * 6 * Math.PI) / 180;
            const x1 = (100 + Math.sin(angle) * 85).toFixed(2);
            const y1 = (100 - Math.cos(angle) * 85).toFixed(2);
            const x2 = (100 + Math.sin(angle) * 89).toFixed(2);
            const y2 = (100 - Math.cos(angle) * 89).toFixed(2);
            return (
              <line
                key={`m-${i}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="var(--color-text-tertiary)"
                strokeOpacity="0.5"
                strokeWidth="1"
              />
            );
          })}

          {/* 12 bold hour markers matching reference clock */}
          {Array.from({ length: 12 }).map((_, i) => {
            const deg = i * 30;
            if (i === 0) {
              return (
                <g key={`h-${i}`} transform="translate(100, 18)">
                  <rect x="-3.5" y="0" width="2.4" height="10" rx="1" fill="var(--color-text)" />
                  <rect x="1.1" y="0" width="2.4" height="10" rx="1" fill="var(--color-text)" />
                </g>
              );
            }
            return (
              <g key={`h-${i}`} transform={`rotate(${deg} 100 100)`}>
                <polygon points="100,26 96.5,18 103.5,18" fill="var(--color-text)" />
                <circle cx="100" cy="14" r="1.4" fill="var(--color-text-tertiary)" />
              </g>
            );
          })}

          {/* Left Moon-Phase Subdial */}
          <g transform="translate(65, 100)">
            <circle
              cx="0"
              cy="0"
              r="14"
              fill="var(--color-bg-secondary)"
              stroke="var(--color-border)"
              strokeWidth="1.2"
            />
            <path d="M 2,-10 A 10,10 0 1,0 2,10 A 7,10 0 1,1 2,-10 Z" fill="var(--color-text-tertiary)" opacity="0.55" />
          </g>

          {/* Right Day + Framed Date Box */}
          <g transform="translate(136, 100)">
            <text
              x="0"
              y="-10"
              textAnchor="middle"
              fontSize="6.5"
              fontWeight="700"
              fill="var(--color-text-tertiary)"
              letterSpacing="1"
            >
              {dayStr}
            </text>
            <rect
              x="-10"
              y="-6"
              width="20"
              height="14"
              rx="2.5"
              fill="var(--color-bg)"
              stroke="var(--color-border)"
              strokeWidth="1.2"
            />
            <text
              x="0"
              y="3.8"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="800"
              fill="var(--color-text)"
            >
              {dateNum}
            </text>
          </g>

          {/* Visitor City Label */}
          <text
            x="100"
            y="142"
            textAnchor="middle"
            fontSize="7"
            fontWeight="700"
            letterSpacing="1.6"
            fill="var(--color-text-tertiary)"
          >
            {city.slice(0, 12)}
          </text>

          {/* Hour Hand */}
          <line
            x1="100"
            y1="108"
            x2="100"
            y2="52"
            stroke="var(--color-text)"
            strokeWidth="4.2"
            strokeLinecap="round"
            transform={`rotate(${hourDeg} 100 100)`}
          />

          {/* Minute Hand */}
          <line
            x1="100"
            y1="112"
            x2="100"
            y2="34"
            stroke="var(--color-text)"
            strokeWidth="3.2"
            strokeLinecap="round"
            transform={`rotate(${minDeg} 100 100)`}
          />

          {/* Second Hand */}
          <line
            x1="100"
            y1="118"
            x2="100"
            y2="28"
            stroke="var(--color-primary-text)"
            strokeWidth="1.6"
            strokeLinecap="round"
            transform={`rotate(${secDeg} 100 100)`}
          />
          <circle cx="100" cy="100" r="4.5" fill="var(--color-text)" />
          <circle cx="100" cy="100" r="2" fill="var(--color-primary-text)" />
        </svg>
      </div>
    </div>
  );
}
