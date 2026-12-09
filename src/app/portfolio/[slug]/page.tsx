"use client";

import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { portfolioFiles } from "@/lib/portfolio";

export default function PortfolioViewerPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();

  const file = portfolioFiles.find((f) => f.slug === slug);

  if (!file) {
    return (
      <div className="shell section-pad">
        <h1 className="text-3xl font-bold tracking-[-0.02em]">
          Portfolio not found
        </h1>
        <p className="mt-3 text-grey">
          The portfolio you are looking for doesn&rsquo;t exist.
        </p>
        <button
          type="button"
          onClick={() => router.push("/portfolio")}
          className="label mt-8 inline-flex items-center gap-2 border border-ink px-4 py-2.5 transition-colors hover:bg-ink hover:text-paper"
        >
          <ArrowLeft size={13} /> Back to Portfolio
        </button>
      </div>
    );
  }

  const pdfUrl = `/${encodeURI(file.fileName)}`;

  return (
    <div className="flex min-h-screen flex-col">
      <div className="sticky top-0 z-50 border-b border-ink/15 bg-paper/95 backdrop-blur">
        <div className="shell flex h-14 items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => router.push("/portfolio")}
            className="label inline-flex items-center gap-2 text-grey transition-colors hover:text-ink"
          >
            <ArrowLeft size={13} />
            Portfolio
          </button>

          <span className="label hidden text-ink sm:inline">{file.title}</span>

          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="label inline-flex items-center gap-2 text-ink transition-colors hover:text-orange"
          >
            Open <ArrowUpRight size={13} />
          </a>
        </div>
      </div>

      <div className="flex-1 bg-[#f4f4f1]">
        <iframe
          src={pdfUrl}
          className="h-[calc(100vh-3.5rem)] w-full border-none"
          title={file.title}
        />
      </div>

      <div className="fixed bottom-4 left-4 right-4 z-50 md:hidden">
        <a href={pdfUrl} target="_blank" rel="noopener noreferrer">
          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 bg-orange px-6 py-3.5 text-base font-medium text-paper"
          >
            Open PDF to View
            <ArrowUpRight size={15} />
          </button>
        </a>
      </div>
    </div>
  );
}
