import {
  githubCalendarTimeZone,
  githubUsername,
} from "@/components/sections/development/data";

export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export type ContributionDay = Readonly<{
  date: string;
  count: number;
  level: ContributionLevel;
}>;

type Available<T> = Readonly<{ status: "available"; value: T }>;
type Unavailable = Readonly<{ status: "unavailable" }>;

export type GitHubProfileResult =
  | Available<Readonly<{ publicRepos: number }>>
  | Unavailable;
export type GitHubContributionsResult =
  | Available<Readonly<{ days: readonly ContributionDay[]; total: number }>>
  | Unavailable;

export type GitHubActivityData = Readonly<{
  profile: GitHubProfileResult;
  contributions: GitHubContributionsResult;
}>;

const REVALIDATE_SECONDS = 3600;
const DAYS_IN_PERIOD = 365;
const FETCH_TIMEOUT_MILLISECONDS = 10_000;
const unavailable: Unavailable = { status: "unavailable" };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isCalendarDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split("-").map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));

  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

function isContributionDay(
  value: unknown,
): value is Record<string, unknown> & ContributionDay {
  return (
    isRecord(value) &&
    isCalendarDate(value.date) &&
    typeof value.count === "number" &&
    Number.isInteger(value.count) &&
    value.count >= 0 &&
    typeof value.level === "number" &&
    Number.isInteger(value.level) &&
    value.level >= 0 &&
    value.level <= 4
  );
}

function parseContributionDays(value: unknown): ContributionDay[] | null {
  if (!isRecord(value) || !Array.isArray(value.contributions)) {
    return null;
  }

  const days: ContributionDay[] = [];
  const seenDates = new Set<string>();

  for (const contribution of value.contributions) {
    if (!isContributionDay(contribution) || seenDates.has(contribution.date)) {
      return null;
    }

    seenDates.add(contribution.date);
    days.push({
      date: contribution.date,
      count: contribution.count,
      level: contribution.level,
    });
  }

  return days;
}

function addCalendarDays(date: string, offset: number): string {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + offset))
    .toISOString()
    .slice(0, 10);
}

function getTodayCalendarDate(): string {
  const dateParts = new Intl.DateTimeFormat("en-US", {
    timeZone: githubCalendarTimeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const year = dateParts.find((part) => part.type === "year")?.value;
  const month = dateParts.find((part) => part.type === "month")?.value;
  const day = dateParts.find((part) => part.type === "day")?.value;

  if (!year || !month || !day) {
    throw new Error("Unable to resolve the GitHub calendar date.");
  }

  return `${year}-${month}-${day}`;
}

function normalizeLast365Days(
  contributions: readonly ContributionDay[],
): ContributionDay[] {
  const contributionsByDate = new Map(
    contributions.map((contribution) => [contribution.date, contribution]),
  );
  const today = getTodayCalendarDate();
  const days: ContributionDay[] = [];

  for (let offset = DAYS_IN_PERIOD - 1; offset >= 0; offset -= 1) {
    const date = addCalendarDays(today, -offset);
    days.push(contributionsByDate.get(date) ?? { date, count: 0, level: 0 });
  }

  return days;
}

async function getPublicRepositoryCount(): Promise<GitHubProfileResult> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${githubUsername}`,
      {
        next: { revalidate: REVALIDATE_SECONDS },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MILLISECONDS),
      },
    );

    if (!response.ok) return unavailable;

    const payload: unknown = await response.json();
    if (
      !isRecord(payload) ||
      typeof payload.public_repos !== "number" ||
      !Number.isInteger(payload.public_repos) ||
      payload.public_repos < 0
    ) {
      return unavailable;
    }

    return {
      status: "available",
      value: { publicRepos: payload.public_repos },
    };
  } catch {
    return unavailable;
  }
}

async function getDailyContributions(): Promise<GitHubContributionsResult> {
  try {
    const response = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${githubUsername}`,
      {
        next: { revalidate: REVALIDATE_SECONDS },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MILLISECONDS),
      },
    );

    if (!response.ok) return unavailable;

    const payload: unknown = await response.json();
    const contributions = parseContributionDays(payload);
    if (!contributions) return unavailable;

    const days = normalizeLast365Days(contributions);

    return {
      status: "available",
      value: {
        days,
        total: days.reduce((sum, contribution) => sum + contribution.count, 0),
      },
    };
  } catch {
    return unavailable;
  }
}

export async function getGitHubActivity(): Promise<GitHubActivityData> {
  const [profile, contributions] = await Promise.all([
    getPublicRepositoryCount(),
    getDailyContributions(),
  ]);

  return { profile, contributions };
}
