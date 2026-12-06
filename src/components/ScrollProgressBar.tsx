"use client";

import React, { useEffect, useState } from "react";

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(ratio * 100);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed right-1.5 sm:right-2.5 top-1/2 -translate-y-1/2 z-40 h-28 sm:h-36 w-[3px] rounded-full bg-[var(--color-border)]/60 overflow-hidden pointer-events-none"
    >
      <div
        className="w-full rounded-full bg-gradient-to-b from-[#550000] to-[#c83e3e] shadow-[0_0_10px_#801515]"
        style={{ height: `${Math.max(8, progress)}%` }}
      />
    </div>
  );
}
