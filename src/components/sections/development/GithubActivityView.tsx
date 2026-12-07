"use client";

import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import {
  githubProfileUrl,
  githubUsername,
} from "@/components/sections/development/data";
import type {
  ContributionDay,
  ContributionLevel,
  GitHubActivityData,
} from "@/lib/github";
import type { GithubActivityCopy } from "./types";

const levelColors: Record<ContributionLevel, string> = {
  0: "rgba(167,139,250,0.08)",
  1: "rgba(167,139,250,0.25)",
  2: "rgba(167,139,250,0.45)",
  3: "rgba(167,139,250,0.70)",
  4: "rgba(167,139,250,0.95)",
};

function formatDayTooltip(
  template: Readonly<{ singular: string; plural: string }>,
  date: string,
  count: number,
) {
  return (count === 1 ? template.singular : template.plural)
    .replace("{date}", date)
    .replace("{count}", String(count));
}

function ContributionHeatmap({
  days,
  locale,
  copy,
}: Readonly<{
  days: readonly ContributionDay[];
  locale: string;
  copy: GithubActivityCopy;
}>) {
  const firstDay = days[0];
  const startPadding = firstDay
    ? new Date(`${firstDay.date}T00:00:00.000Z`).getUTCDay()
    : 0;
  const paddedDays: Array<ContributionDay | null> = Array.from(
    { length: startPadding },
    () => null,
  );
  paddedDays.push(...days);

  const weeks: Array<Array<ContributionDay | null>> = [];
  for (let index = 0; index < paddedDays.length; index += 7) {
    weeks.push(paddedDays.slice(index, index + 7));
  }

  return (
    <div
      role="region"
      aria-label={copy.heatmapLabel}
      tabIndex={0}
      className="max-w-full overflow-x-auto overscroll-x-contain pb-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
    >
      <div className="flex w-max gap-1">
        {weeks.map((week, weekIndex) => (
          <div key={`week-${weekIndex}`} className="flex flex-col gap-1">
            {Array.from({ length: 7 }, (_, dayIndex) => {
              const contribution = week[dayIndex] ?? null;

              if (!contribution) {
                return (
                  <span
                    key={`padding-${weekIndex}-${dayIndex}`}
                    aria-hidden="true"
                    className="size-2.5 shrink-0"
                  />
                );
              }

              const formattedDate = new Intl.DateTimeFormat(locale, {
                dateStyle: "medium",
                timeZone: "UTC",
              }).format(new Date(`${contribution.date}T00:00:00.000Z`));
              const tooltip = formatDayTooltip(
                copy.dayTooltip,
                formattedDate,
                contribution.count,
              );

              return (
                <motion.span
                  key={contribution.date}
                  role="img"
                  aria-label={tooltip}
                  title={tooltip}
                  whileHover={{ scale: 1.4 }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.2, delay: weekIndex * 0.012 }}
                  className="size-2.5 shrink-0 rounded-sm"
                  style={{ backgroundColor: levelColors[contribution.level] }}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function GithubActivityView({
  activity,
  copy,
}: Readonly<{
  activity: GitHubActivityData;
  copy: GithubActivityCopy;
}>) {
  const locale = copy.locale === "en" ? "en-US" : "pt-BR";
  const contributions = activity.contributions;
  const profile = activity.profile;
  const numberFormat = new Intl.NumberFormat(locale);

  return (
    <div className="flex min-w-0 flex-col justify-between gap-8 lg:flex-row lg:items-stretch">
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
        <div
          className="flex min-w-0 flex-col gap-4 rounded-sm border p-4"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "rgba(10,10,10,0.45)",
          }}
        >
          {contributions.status === "available" ? (
            <>
              <ContributionHeatmap
                days={contributions.value.days}
                locale={locale}
                copy={copy}
              />
              <div
                aria-label={copy.contributionIntensity}
                className="flex flex-wrap items-center justify-end gap-1.5 font-mono text-[10px]"
                style={{ color: "var(--foreground-muted)" }}
              >
                <span>{copy.less}</span>
                {([0, 1, 2, 3, 4] as const).map((level) => (
                  <span
                    key={level}
                    aria-hidden="true"
                    className="size-2 rounded-sm"
                    style={{ backgroundColor: levelColors[level] }}
                  />
                ))}
                <span>{copy.more}</span>
              </div>
              {contributions.value.total === 0 && (
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "var(--foreground-muted)" }}
                >
                  {copy.noContributions}
                </p>
              )}
            </>
          ) : (
            <p
              role="status"
              className="py-4 text-sm leading-relaxed"
              style={{ color: "var(--foreground-muted)" }}
            >
              {copy.contributionsUnavailable}
            </p>
          )}
        </div>
      </div>

      <aside
        className="flex min-w-0 flex-col justify-between gap-4 border-t pt-4 lg:w-72 lg:shrink-0 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="flex flex-col gap-3">
          <div
            className="flex items-center justify-between gap-3 rounded-sm border p-3"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "rgba(255,255,255,0.02)",
            }}
          >
            <span
              className="font-mono text-xs"
              style={{ color: "var(--foreground-muted)" }}
            >
              {copy.totalContributions}
            </span>
            <span
              className="shrink-0 font-mono text-sm font-bold"
              style={{ color: "var(--foreground)" }}
            >
              {contributions.status === "available"
                ? numberFormat.format(contributions.value.total)
                : "—"}
            </span>
          </div>
          <div
            className="flex items-center justify-between gap-3 rounded-sm border p-3"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "rgba(255,255,255,0.02)",
            }}
          >
            <span
              className="font-mono text-xs"
              style={{ color: "var(--foreground-muted)" }}
            >
              {copy.publicRepositories}
            </span>
            <span
              className="shrink-0 font-mono text-sm font-bold"
              style={{ color: "var(--foreground)" }}
            >
              {profile.status === "available"
                ? numberFormat.format(profile.value.publicRepos)
                : "—"}
            </span>
          </div>
          {profile.status === "unavailable" && (
            <p
              role="status"
              className="text-xs leading-relaxed"
              style={{ color: "var(--foreground-muted)" }}
            >
              {copy.repositoriesUnavailable}
            </p>
          )}
        </div>

        <a
          href={githubProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-10 items-center justify-center gap-2 rounded-sm border border-border/50 bg-white/2 px-4 py-2.5 font-mono text-xs text-accent transition-colors hover:border-accent/60 hover:bg-accent-glow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <FaGithub aria-hidden="true" className="size-4 shrink-0" />
          <span className="min-w-0 break-all">
            github.com/{githubUsername.toLowerCase()}
          </span>
          <ExternalLink aria-hidden="true" className="size-3.5 shrink-0" />
        </a>
      </aside>
    </div>
  );
}
