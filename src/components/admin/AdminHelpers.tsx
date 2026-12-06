"use client";

import React, { useState } from "react";
import { Loader2, Upload } from "lucide-react";

export function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string | number;
  onChange: (val: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-1.5">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3.5 py-2 rounded-xl text-sm border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text)] focus:outline-none focus:border-[#801515]"
      />
    </div>
  );
}

export function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-1.5">
        {label}
      </label>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3.5 py-2 rounded-xl text-sm border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text)] focus:outline-none focus:border-[#801515]"
      />
    </div>
  );
}

export function UploadButton({
  folder = "uploads",
  label = "Upload File",
  accept = "image/*,.pdf",
  onUploaded,
  onError,
}: {
  folder?: string;
  label?: string;
  accept?: string;
  onUploaded: (url: string) => void;
  onError: (msg: string) => void;
}) {
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const json = await res.json();
      if (!res.ok) {
        onError(json.error || "Upload gagal.");
      } else if (json.url) {
        onUploaded(json.url);
      }
    } catch {
      onError("Gagal mengupload file.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border border-[var(--color-border)] bg-[var(--color-bg-secondary)] hover:border-[#801515] cursor-pointer transition-colors">
      {uploading ? (
        <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--color-primary-text)]" />
      ) : (
        <Upload className="w-3.5 h-3.5 text-[var(--color-primary-text)]" />
      )}
      <span>{uploading ? "Uploading..." : label}</span>
      <input type="file" accept={accept} onChange={handleFile} className="hidden" />
    </label>
  );
}
