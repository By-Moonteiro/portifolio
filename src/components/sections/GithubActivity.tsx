import { Suspense } from "react";
import { GitCommit } from "lucide-react";
import { getGitHubActivity } from "@/lib/github";
import GithubActivityView from "@/components/sections/development/GithubActivityView";
import type { GithubActivityCopy } from "@/components/sections/development/types";

async function GithubActivityContent({
  copy,
}: Readonly<{ copy: GithubActivityCopy }>) {
  const activity = await getGitHubActivity();
  return <GithubActivityView activity={activity} copy={copy} />;
}

export default function GithubActivity({
  copy,
}: Readonly<{ copy: GithubActivityCopy }>) {
  return (
    <section
      aria-labelledby="development-github-title"
      className="flex flex-col gap-6 rounded-sm border p-6 transition-colors duration-200 hover:border-violet-300/40 lg:p-8"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "rgba(255,255,255,0.02)",
      }}
    >
      <header
        className="flex flex-col justify-between gap-2 border-b pb-3 sm:flex-row sm:items-center"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="flex items-center gap-2">
          <GitCommit
            aria-hidden="true"
            className="size-4"
            style={{ color: "var(--accent)" }}
          />
          <h3
            id="development-github-title"
            className="font-mono text-xs tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            {copy.title}
          </h3>
        </div>
        <span
          className="font-mono text-[11px]"
          style={{ color: "var(--foreground-muted)" }}
        >
          {copy.context}
        </span>
      </header>

      <Suspense
        fallback={
          <p
            role="status"
            className="py-4 text-sm"
            style={{ color: "var(--foreground-muted)" }}
          >
            {copy.loading}
          </p>
        }
      >
        <GithubActivityContent copy={copy} />
      </Suspense>
    </section>
  );
}
