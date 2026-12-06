"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { ActivityCalendar, Activity } from "react-activity-calendar";
import { BookMarked, Star, Users } from "lucide-react";
import { Locale } from "@/types/portfolio";
import { UI_COPY } from "@/lib/i18n";
import { useTheme } from "@/components/ThemeProvider";

function buildFallbackActivities(): Activity[] {
  const days: Activity[] = [];
  const today = new Date();
  for (let i = 180; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const pseudo = (i * 17 + d.getDay() * 13) % 9;
    const level = pseudo === 0 ? 0 : pseudo < 3 ? 1 : pseudo < 6 ? 2 : pseudo < 8 ? 3 : 4;
    days.push({
      date: d.toISOString().slice(0, 10),
      count: level * 3,
      level,
    });
  }
  return days;
}

const emptySubscribe = () => () => {};

export function GithubSection({
  locale,
  username,
}: {
  locale: Locale;
  username: string;
}) {
  const { theme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const t = UI_COPY[locale].sections;
  const cleanUser = username.trim() || "fadhilafiqbadruzzaman";

  const [activities, setActivities] = useState<Activity[]>(() =>
    typeof window !== "undefined" ? buildFallbackActivities() : []
  );
  const [totalContributions, setTotalContributions] = useState<number>(0);
  const [followers, setFollowers] = useState<number>(0);
  const [repos, setRepos] = useState<number>(0);
  const [stars, setStars] = useState<number>(0);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const contribRes = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(cleanUser)}?y=last`
        );
        if (contribRes.ok) {
          const json = await contribRes.json();
          if (active && Array.isArray(json.contributions) && json.contributions.length > 0) {
            setActivities(json.contributions);
            const sum =
              json.total?.lastYear ??
              json.contributions.reduce((a: number, c: Activity) => a + c.count, 0);
            setTotalContributions(sum);
          }
        }
      } catch {
        // fallback already set
      }

      try {
        const userRes = await fetch(`https://api.github.com/users/${encodeURIComponent(cleanUser)}`);
        if (userRes.ok) {
          const u = await userRes.json();
          if (active) {
            setFollowers(u.followers ?? 0);
            setRepos(u.public_repos ?? 0);
          }
        }
        const reposRes = await fetch(
          `https://api.github.com/users/${encodeURIComponent(cleanUser)}/repos?per_page=100`
        );
        if (reposRes.ok) {
          const list = await reposRes.json();
          if (active && Array.isArray(list)) {
            const totalStars = list.reduce(
              (acc: number, r: { stargazers_count?: number }) => acc + (r.stargazers_count || 0),
              0
            );
            setStars(totalStars);
          }
        }
      } catch {
        // ignore rate-limit silently
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [cleanUser]);

  return (
    <section id="github" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="mb-10 sm:mb-12">
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight section-heading-underline">
          {t.github}
        </h2>
      </div>

      {/* Full-width Heatmap Card (matching screenshot) */}
      <div className="spotlight-card rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 sm:p-7 overflow-hidden shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <a
            href={`https://github.com/${cleanUser}`}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold text-[var(--color-primary-text)] hover:underline"
          >
            @{cleanUser}
          </a>
          <span className="text-xs text-[var(--color-text-secondary)]">
            <strong className="text-[var(--color-text)] font-semibold">
              {totalContributions.toLocaleString()}
            </strong>{" "}
            {t.githubContributions}
          </span>
        </div>

        <div className="w-full overflow-x-auto pb-2">
          <div className="min-w-[680px]">
            {mounted && activities.length > 0 ? (
              <ActivityCalendar
                data={activities}
                colorScheme={theme}
                blockSize={12}
                blockMargin={3}
                blockRadius={3}
                fontSize={11}
                showTotalCount={false}
                labels={{
                  legend: {
                    less: locale === "id" ? "Sedikit" : "Less",
                    more: locale === "id" ? "Banyak" : "More",
                  },
                }}
                theme={{
                  light: ["#eeeef2", "#f9d6d6", "#e59999", "#9e2a2b", "#550000"],
                  dark: ["#141416", "#330000", "#550000", "#801515", "#b82929"],
                }}
              />
            ) : (
              <div className="h-[138px] w-full rounded-xl bg-[var(--color-bg-secondary)] animate-pulse" />
            )}
          </div>
        </div>
      </div>

      {/* 3-Column Stats Row BELOW Heatmap (matching screenshot!) */}
      <div className="mt-4 grid grid-cols-3 gap-3 sm:gap-4">
        {[
          { label: t.followers, value: followers, icon: Users, color: "#9e1b1b" },
          { label: t.repositories, value: repos, icon: BookMarked, color: "#3b82f6" },
          { label: t.stars, value: stars, icon: Star, color: "#f59e0b" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="spotlight-card rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 sm:p-5 flex flex-col items-center justify-center text-center gap-2 shadow-sm"
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${stat.color}18`, color: stat.color }}
              >
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-xl sm:text-2xl font-black text-[var(--color-text)] font-mono">
                {stat.value.toLocaleString()}
              </span>
              <span className="text-[11px] sm:text-xs text-[var(--color-text-secondary)]">
                {stat.label}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
