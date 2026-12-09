"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { portfolioFiles } from "@/lib/portfolio";

export default function PortfolioViewerPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();

  const file = portfolioFiles.find((f) => f.slug === slug);

  if (!file) {
    return (
      <div className="container-x py-24">
        <span className="label text-grey">404</span>
        <h1 className="mt-6 display-sm">Portfolio not found</h1>
        <p className="mt-6 body-lg max-w-[46ch] text-ink/70">
          The portfolio you’re looking for doesn’t exist.
        </p>
        <Link
          href="/portfolio"
          className="mt-10 inline-block label text-ink transition-colors hover:text-orange"
        >
          ← All portfolios
        </Link>
      </div>
    );
  }

  const pdfUrl = `/${encodeURI(file.fileName)}`;

  return (
    <div className="flex min-h-screen flex-col">
      {/* Thin mono bar */}
      <div className="sticky top-14 z-40 border-b border-ink/15 bg-paper/95 backdrop-blur-sm md:top-16">
        <div className="container-x flex h-14 items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => router.push("/portfolio")}
            className="label text-grey transition-colors hover:text-orange"
          >
            ← Portfolio
          </button>

          <span className="label hidden text-ink sm:block">{file.title}</span>

          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="label text-grey transition-colors hover:text-orange"
          >
            Open ↗
          </a>
        </div>
      </div>

      <div className="flex-1">
        <iframe
          src={pdfUrl}
          className="h-[calc(100vh-7rem)] w-full border-none md:h-[calc(100vh-7.5rem)]"
          title={file.title}
        />
      </div>

      {/* Mobile fallback */}
      <div className="fixed bottom-4 left-4 right-4 z-50 md:hidden">
        <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="block">
          <Button className="w-full">
            Open PDF to View
            <span aria-hidden="true">↗</span>
          </Button>
        </a>
      </div>
    </div>
  );
}
