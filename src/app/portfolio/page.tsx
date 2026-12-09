"use client";

import IndexRow from "@/components/ui/IndexRow";
import { portfolioFiles } from "@/lib/portfolio";

const categoryLabel: Record<string, string> = {
  "ui-ux": "UI/UX Design",
  "urban-design": "Urban Design",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="container-x pt-12 md:pt-20">
        <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
          <span className="label text-grey">03 / Portfolio</span>
          <span className="label text-grey">{portfolioFiles.length} PDFs</span>
          <span className="label text-grey">Full decks</span>
        </div>

        <h1 className="mt-8 md:mt-12 display-sm">Portfolio</h1>

        <p className="mt-8 md:mt-12 body-lg max-w-[52ch]">
          The complete decks, readable in the browser — project context, process,
          and outcomes laid out page by page.
        </p>
      </section>

      <section className="container-x section">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-ink/15 pt-6">
          <span className="label text-grey">Index</span>
          <span className="label text-grey">Select to open</span>
        </div>

        <div className="mt-8 border-t border-ink/15">
          {portfolioFiles.map((file, i) => (
            <IndexRow
              key={file.slug}
              index={String(i + 1).padStart(2, "0")}
              title={file.title}
              category={categoryLabel[file.slug] ?? "Portfolio"}
              year="PDF"
              href={`/portfolio/${file.slug}`}
            />
          ))}
        </div>

        <p className="mt-8 max-w-[58ch] text-base leading-relaxed text-ink/60">
          Each deck opens in a built-in viewer. On mobile, use the button at the
          bottom of the viewer to open the PDF in a new tab.
        </p>
      </section>
    </>
  );
}
