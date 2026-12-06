import React from "react";

export function BrandLogo({
  monogram = "AW",
  className = "w-9 h-9",
}: {
  monogram?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-card)]/90 backdrop-blur-md transition-transform duration-300 hover:scale-110 ${className}`}
    >
      <svg
        viewBox="0 0 40 40"
        className="w-full h-full p-1.5"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="logoGrad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#550000" />
            <stop offset="100%" stopColor="#c83e3e" />
          </linearGradient>
        </defs>
        <path
          d="M8 29L15.5 9L22 25L27 13L33 29"
          stroke="url(#logoGrad)"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="31.5" r="1.6" fill="#801515" />
      </svg>
      <span className="sr-only">{monogram}</span>
    </div>
  );
}
