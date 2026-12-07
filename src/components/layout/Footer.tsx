"use client";

import { ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");

  return (
    <footer
      className="relative z-10 py-8 px-6"
      style={{ borderTop: "1px solid var(--border)" }}
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 sm:flex-row sm:justify-between sm:gap-6">
        <span
          className="text-center font-mono text-xs"
          style={{ color: "var(--foreground-muted)" }}
        >
          © 2026 —{" "}
          <span
            className="font-mono text-xs"
            style={{ color: "var(--accent)" }}
          >
            @Moonteiro
            <span style={{ animation: "blink 1s step-end infinite" }}>_</span>
          </span>
        </span>
        <a
          href="#"
          onClick={(event) => {
            event.preventDefault();
            const prefersReducedMotion = window.matchMedia(
              "(prefers-reduced-motion: reduce)",
            ).matches;
            window.scrollTo({
              top: 0,
              behavior: prefersReducedMotion ? "instant" : "smooth",
            });
          }}
          className="group inline-flex min-h-9 items-center gap-2 rounded-sm font-mono text-xs text-foreground-muted transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none"
        >
          {t("backToTop")}
          <ArrowUp
            aria-hidden="true"
            className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none"
          />
        </a>
      </div>
    </footer>
  );
}
