"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioFiles } from "@/lib/portfolio";

const meta: Record<string, { category: string; pages: string }> = {
  "ui-ux": { category: "UI/UX Design", pages: "Digital product work" },
  "urban-design": { category: "Urban Design", pages: "Spatial + urban work" },
};

export default function PortfolioPage() {
  return (
    <>
      <section className="shell border-b border-ink/15 py-12 md:py-16">
        <span className="label text-grey">Portfolio — {portfolioFiles.length} decks</span>
        <h1 className="mt-4 text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.03em]">
          Portfolio
        </h1>
        <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-grey">
          The complete decks, readable in the browser — project context,
          process, and outcomes laid out page by page.
        </p>
      </section>

      <section className="shell section-pad">
        <div className="grid gap-5 md:grid-cols-2">
          {portfolioFiles.map((file, i) => (
            <Link
              key={file.slug}
              href={`/portfolio/${file.slug}`}
              className="group flex flex-col justify-between border border-ink/20 bg-paper p-8 transition-colors hover:border-ink md:p-10"
            >
              <div className="flex items-start justify-between gap-6">
                <span className="label text-grey">
                  {String(i + 1).padStart(2, "0")} / PDF
                </span>
                <ArrowUpRight size={18} className="text-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>

              <h2 className="mt-16 text-[clamp(1.4rem,2.4vw,1.9rem)] font-semibold leading-tight tracking-[-0.02em] transition-colors group-hover:text-orange">
                {file.title}
              </h2>
              <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-grey">
                {file.description}
              </p>

              <div className="mt-8 flex items-center justify-between border-t border-ink/15 pt-4">
                <span className="label text-grey">
                  {meta[file.slug]?.category ?? "Portfolio"}
                </span>
                <span className="label text-grey">Open deck</span>
              </div>
            </Link>
          ))}
        </div>

        <p className="mt-8 max-w-[58ch] text-sm leading-relaxed text-grey">
          Each deck opens in a built-in viewer. On mobile, use the button at the
          bottom of the viewer to open the PDF in a new tab.
        </p>
      </section>
    </>
  );
}
