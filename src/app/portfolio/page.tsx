"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioFiles } from "@/lib/portfolio";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

const meta: Record<string, string> = {
  "ui-ux": "UI/UX Design",
  "urban-design": "Urban Design",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="shell border-b border-ink/15 py-12 md:py-16">
        <Reveal y={14}>
          <span className="label text-grey">
            Portfolio — {portfolioFiles.length} decks
          </span>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="mt-4 text-[clamp(2.6rem,5vw,4.2rem)] font-bold leading-[1.06] tracking-[-0.035em]">
            <span className="display-outline">Portfolio</span>
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-grey">
            The complete decks, readable in the browser — project context,
            process, and outcomes laid out page by page.
          </p>
        </Reveal>
      </section>

      <section className="shell section-pad">
        <RevealGroup className="grid gap-5 md:grid-cols-2">
          {portfolioFiles.map((file, i) => (
            <RevealItem key={file.slug} className="h-full">
              <Link
                href={"/portfolio/" + file.slug}
                className="group card-lift flex h-full flex-col justify-between border border-ink/20 bg-paper p-8 hover:border-ink md:p-10"
              >
                <div className="flex items-start justify-between gap-6">
                  <span className="label text-grey">
                    {String(i + 1).padStart(2, "0")} / PDF
                  </span>
                  <ArrowUpRight
                    size={20}
                    className="text-ink transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-orange"
                  />
                </div>

                <h2 className="mt-16 text-[clamp(1.3rem,2.2vw,1.7rem)] font-heavy leading-[1.2] tracking-[-0.01em] text-ink transition-colors group-hover:text-orange">
                  {file.title}
                </h2>
                <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-grey">
                  {file.description}
                </p>

                <div className="mt-8 flex items-center justify-between border-t border-ink/15 pt-4">
                  <span className="label text-grey">
                    {meta[file.slug] ?? "Portfolio"}
                  </span>
                  <span className="label text-grey">Open deck</span>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>

        <p className="mt-8 max-w-[58ch] text-sm leading-relaxed text-grey">
          Each deck opens in a built-in viewer. On mobile, use the button at the
          bottom of the viewer to open the PDF in a new tab.
        </p>
      </section>
    </>
  );
}
