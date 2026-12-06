"use client";

import React, { useState } from "react";
import { Calendar, CheckCircle2, Mail, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { Locale, SiteSettings } from "@/types/portfolio";
import { UI_COPY } from "@/lib/i18n";

export function ContactClient({
  locale,
  settings,
}: {
  locale: Locale;
  settings: SiteSettings;
}) {
  const t = UI_COPY[locale].contactPage;
  const [mode, setMode] = useState<"message" | "call">("message");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>(t.topics[0]);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) return;
    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, mode, message }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error || "Failed to send message.");
      } else {
        setSuccess(true);
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setErrorMsg("Network error.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-28 sm:pt-36 pb-24">
      <div className="max-w-2xl">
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

        {/* Social Pills */}
        <div className="mt-6 flex flex-wrap gap-2.5">
          <a
            href={`mailto:${settings.social_email}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border border-[var(--color-border)] bg-[var(--color-card)] hover:border-[#801515]/60"
          >
            <Mail className="w-3.5 h-3.5 text-[var(--color-primary-text)]" />
            {settings.social_email}
          </a>
          <a
            href={settings.social_github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border border-[var(--color-border)] bg-[var(--color-card)] hover:border-[#801515]/60"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            GitHub
          </a>
          <a
            href={settings.social_linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border border-[var(--color-border)] bg-[var(--color-card)] hover:border-[#801515]/60"
          >
            <LinkedinIcon className="w-3.5 h-3.5 text-sky-400" />
            LinkedIn
          </a>
        </div>
      </div>

      {/* Mode Toggle */}
      <div className="mt-10 inline-flex p-1 rounded-full border border-[var(--color-border)] bg-[var(--color-card)]">
        <button
          type="button"
          onClick={() => setMode("message")}
          className={`px-5 py-2 rounded-full text-xs font-semibold transition-colors ${
            mode === "message"
              ? "bg-[#550000] text-white"
              : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
          }`}
        >
          {t.tabMessage}
        </button>
        <button
          type="button"
          onClick={() => setMode("call")}
          className={`px-5 py-2 rounded-full text-xs font-semibold transition-colors ${
            mode === "call"
              ? "bg-[#550000] text-white"
              : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
          }`}
        >
          {t.tabCall}
        </button>
      </div>

      {/* Form or Call Card */}
      <div className="mt-6 rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8">
        {mode === "call" ? (
          <div className="text-center py-8 space-y-5">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#550000]/15 text-[var(--color-primary-text)] flex items-center justify-center">
              <Calendar className="w-7 h-7" />
            </div>
            <p className="text-sm sm:text-base text-[var(--color-text-secondary)] max-w-md mx-auto">
              {t.bookDesc}
            </p>
            <a
              href={settings.booking_url || "https://cal.com"}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-[#550000] text-white hover:bg-[#750000] transition-colors"
            >
              {t.bookBtn}
            </a>
          </div>
        ) : success ? (
          <div className="text-center py-10 space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
            <p className="text-base font-semibold text-[var(--color-text)]">{t.sentSuccess}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1.5">
                  {t.nameLabel}
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl text-sm border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text)] focus:outline-none focus:border-[#801515]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1.5">
                  {t.emailLabel}
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl text-sm border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text)] focus:outline-none focus:border-[#801515]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-2">
                {t.topicLabel}
              </label>
              <div className="flex flex-wrap gap-2">
                {t.topics.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTopic(item)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                      topic === item
                        ? "bg-[#550000]/20 text-[var(--color-primary-text)] border-[#801515]"
                        : "border-[var(--color-border)] text-[var(--color-text-secondary)]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1.5">
                {t.messageLabel}
              </label>
              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-3 rounded-xl text-sm border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text)] focus:outline-none focus:border-[#801515]"
              />
            </div>

            <label className="flex items-start gap-2.5 text-xs text-[var(--color-text-secondary)] cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 accent-[#801515]"
                required
              />
              <span>{t.consentLabel}</span>
            </label>

            {errorMsg && <p className="text-xs text-rose-400">{errorMsg}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-[#550000] text-white hover:bg-[#750000] disabled:opacity-60 transition-colors"
            >
              <Send className="w-4 h-4" />
              {submitting ? t.sending : t.sendBtn}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
