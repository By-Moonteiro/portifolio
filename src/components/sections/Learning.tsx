import DevelopmentCards from "@/components/sections/development/DevelopmentCards";
import type { DevelopmentCopy } from "@/components/sections/development/types";
import GithubActivity from "@/components/sections/GithubActivity";

export default function Learning({
  copy,
}: Readonly<{ copy: DevelopmentCopy }>) {
  return (
    <section id="development" className="relative z-10 px-6 py-20">
      <div className="mx-auto flex max-w-5xl flex-col gap-12">
        <div className="flex items-center gap-4">
          <span
            className="whitespace-nowrap font-mono text-sm tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            ✦ {copy.section.eyebrow}
          </span>
          <div
            className="h-px flex-1"
            style={{ backgroundColor: "var(--accent)", opacity: 0.4 }}
          />
        </div>
        <header className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex flex-col gap-2">
            <h2
              className="text-3xl font-bold sm:text-4xl"
              style={{ color: "var(--foreground)" }}
            >
              {copy.section.title}
            </h2>
          </div>
          <p
            className="max-w-md text-sm leading-relaxed"
            style={{ color: "var(--foreground-muted)" }}
          >
            {copy.section.description}
          </p>
        </header>

        <DevelopmentCards copy={copy} />
        <GithubActivity copy={copy.github} />
      </div>
    </section>
  );
}
