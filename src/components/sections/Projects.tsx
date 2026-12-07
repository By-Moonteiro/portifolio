"use client";

import { useState } from "react";
import ProjectCard from "./projects/ProjectCard";
import { projectData } from "./projects/data";
import type { Project, ProjectSectionCopy } from "./projects/types";
import { motion } from "framer-motion";

type Filter = "all" | "fullstack" | "backend";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

export default function Projects({ copy }: { copy: ProjectSectionCopy }) {
  const filters = [
    { label: copy.filters.all, value: "all" },
    { label: copy.filters.fullstack, value: "fullstack" },
    { label: copy.filters.backend, value: "backend" },
  ] as const;
  const [filter, setFilter] = useState<Filter>("all");

  const projects: Project[] = projectData.map(({ copyKey, ...project }) => ({
    ...copy.projects[copyKey],
    ...project,
  }));

  const filtered = projects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => filter === "all" || project.type === filter);

  return (
    <section
      id="projetos"
      aria-labelledby="projects-title"
      className="relative z-10 flex w-full flex-col border-b px-6 py-16 sm:gap-10 sm:py-20"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 sm:gap-10">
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
        <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-1">
            <h2
              id="projects-title"
              className="font-display text-3xl sm:text-4xl"
              style={{ color: "var(--foreground)" }}
            >
              {copy.section.title}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] sm:text-xs">
            <span style={{ color: "var(--foreground-muted)" }}>
              {copy.section.count}
            </span>
            <span aria-hidden="true" style={{ color: "var(--border)" }}>
              ·
            </span>
            <span style={{ color: "var(--accent)" }}>{copy.section.note}</span>
          </div>
        </header>

        <div className="flex flex-wrap items-center gap-2">
          {filters.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={item.value === filter}
              onClick={() => setFilter(item.value)}
              className="rounded-full px-4 py-1.5 font-mono text-xs transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              style={{
                border:
                  item.value === filter
                    ? "1px solid var(--accent)"
                    : "1px solid var(--border)",
                color:
                  item.value === filter
                    ? "var(--accent)"
                    : "var(--foreground-muted)",
                backgroundColor:
                  item.value === filter
                    ? "rgba(167,139,250,0.08)"
                    : "transparent",
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex min-w-0 flex-col gap-6 sm:gap-8"
        >
          {filtered.map(({ project, index }) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              actions={copy.actions}
              previewCopy={copy.preview}
              technologies={copy.section.technologies}
              doneLabel={copy.doneLabel}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
