"use client";

import React from "react";
import { Printer } from "lucide-react";

export function PrintResumeButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-[#550000] text-white hover:bg-[#750000] transition-colors print:hidden"
    >
      <Printer className="w-4 h-4" />
      {label}
    </button>
  );
}
