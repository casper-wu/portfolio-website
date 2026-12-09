"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { getProjectBySlug, projects } from "@/lib/projects";

const categoryLabels: Record<string, string> = {
  "ui-ux": "UI/UX Design",
  multimedia: "Multimedia Design",
  "urban-design": "Urban Design",
};

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);

  // Hooks must run before the early return below.
  const totalPages = project?.contentPages?.length ?? 0;
  const [zoomIndex, setZoomIndex] = useState<number | null>(null);

  const closeZoom = useCallback(() => setZoomIndex(null), []);

  const stepZoom = useCallback(
    (delta: number) => {
      if (totalPages === 0) return;
      setZoomIndex((i) =>
        i === null ? i : (i + delta + totalPages) % totalPages
      );
    },
    [totalPages]
  );

  useEffect(() => {
    if (zoomIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeZoom();
      else if (e.key === "ArrowLeft") stepZoom(-1);
      else if (e.key === "ArrowRight") stepZoom(1);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [zoomIndex, closeZoom, stepZoom]);

  if (!project) {
    return (
      <div className="shell section-pad">
        <h1 className="text-3xl font-bold tracking-[-0.02em]">
          Project not found
        </h1>
        <p className="mt-3 text-grey">
          The project you are looking for doesn&rsquo;t exist.
        </p>
        <div className="mt-8">
          <Link href="/projects">
            <Button>
              <ArrowLeft size={15} /> Back to Projects
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  const related = projects
    .filter((p) => p.slug !== slug && p.category === project.category)
    .slice(0, 2);

  const category = categoryLabels[project.category] ?? project.category;
  const hasCover =
    !!project.image && !project.image.startsWith("/images/placeholder-");

  const details = [
    { label: "Role", value: project.role },
    { label: "Duration", value: project.duration },
    { label: "Tools", value: project.tools.join(", ") },
    { label: "Year", value: project.year },
  ];

  return (
    <>
      <section className="shell border-b border-ink/15 py-8 md:py-12">
        <Link
          href="/projects"
          className="label inline-flex items-center gap-2 text-grey transition-colors hover:text-ink"
        >
          <ArrowLeft size={13} />
          All Projects
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span className="chip">{category}</span>
          <span className="label text-grey">{project.year}</span>
          <span className="label text-grey">
            {String(currentIndex + 1).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        <h1 className="mt-5 text-[clamp(2.2rem,4.4vw,3.6rem)] font-bold leading-[1.12] tracking-[-0.035em]">
          <span className="display-outline">{project.title}</span>
        </h1>
        <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-grey">
          {project.description}
        </p>
      </section>

      {/* Cover media */}
      <section className="shell py-8 md:py-12">
        <figure className="media-zoom overflow-hidden border border-ink/20">
          {project.mediaType === "video" && project.mediaSrc ? (
            <video
              src={project.mediaSrc}
              controls
              className="max-h-[70vh] w-full bg-off-black"
            />
          ) : hasCover ? (
            <img
              src={project.image}
              alt={project.title}
              className="max-h-[70vh] w-full object-contain bg-[#f4f4f1]"
            />
          ) : (
            <div className="flex h-64 flex-col items-center justify-center gap-2 bg-[#f4f4f1] md:h-80">
              <span className="label text-grey">Cover image</span>
              <span className="text-sm text-grey">
                Replace with a screenshot or rendering
              </span>
            </div>
          )}
          <figcaption className="border-t border-ink/20 px-3 py-2 label text-grey">
            Fig. 01 — {project.title}
          </figcaption>
        </figure>
      </section>

      {/* Details + description */}
      <section className="shell section-pad">
        <div className="grid gap-8 md:grid-cols-[0.85fr_2fr] md:gap-12">
          <div className="space-y-5">
            <div className="border border-ink/20 p-6">
              <h2 className="label text-grey">Details</h2>
              <dl className="mt-5 space-y-4">
                {details.map((item) => (
                  <div key={item.label} className="border-t border-ink/10 pt-3">
                    <dt className="label text-grey">{item.label}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="border border-ink/20 p-6">
              <h2 className="label text-grey">Tags</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-[clamp(1.5rem,2.3vw,1.9rem)] font-heavy tracking-[-0.015em] text-ink">
              About this project
            </h2>
            <p className="mt-4 text-base leading-relaxed text-grey">
              {project.fullDescription}
            </p>

            {project.workflowImage && (
              <figure className="mt-8 border border-ink/20">
                <img
                  src={project.workflowImage}
                  alt={`${project.title} workflow`}
                  className="w-full"
                />
                <figcaption className="border-t border-ink/20 px-3 py-2 label text-grey">
                  Fig. 02 — Workflow
                </figcaption>
              </figure>
            )}

            {project.images.length > 0 && (
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.images.map((img, i) => (
                  <figure key={i} className="border border-ink/20">
                    <img
                      src={img}
                      alt={`${project.title} process image ${i + 1}`}
                      loading="lazy"
                      className="h-40 w-full object-cover"
                    />
                    <figcaption className="border-t border-ink/20 px-2.5 py-1.5 label text-grey">
                      Fig. {String(i + 3).padStart(2, "0")} — Process
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Full case study */}
      {project.contentPages && project.contentPages.length > 0 && (
        <section className="border-y border-ink/15 bg-[#f4f4f1]">
          <div className="shell section-pad">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink pb-4">
              <h2 className="text-[clamp(1.6rem,2.5vw,2.1rem)] font-heavy tracking-[-0.02em] text-ink">
                Full Case Study
              </h2>
              <span className="label text-grey">
                {totalPages} pages — click to enlarge
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {project.contentPages.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setZoomIndex(i)}
                  className="group block w-full cursor-zoom-in border border-ink/20 bg-paper text-left transition-colors hover:border-ink"
                  aria-label={`View page ${i + 1} larger`}
                >
                  <img
                    src={src}
                    alt={`${project.title} — page ${i + 1} of ${totalPages}`}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="block h-auto w-full"
                  />
                  <div className="flex items-center justify-between border-t border-ink/15 px-3 py-2">
                    <span className="label text-grey">
                      {String(i + 1).padStart(2, "0")} /{" "}
                      {String(totalPages).padStart(2, "0")}
                    </span>
                    <span className="label text-grey transition-colors group-hover:text-orange">
                      Enlarge
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related */}
      {related.length > 0 && (
        <section className="shell section-pad">
          <div className="flex items-end justify-between gap-4 border-b border-ink pb-4">
            <h2 className="text-[clamp(1.6rem,2.5vw,2.1rem)] font-heavy tracking-[-0.02em] text-ink">
              More {category} projects
            </h2>
            <Link
              href="/projects"
              className="label inline-flex items-center gap-2 text-grey transition-colors hover:text-ink"
            >
              All <ArrowRight size={13} />
            </Link>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {related.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="group card-lift border border-ink/20 p-6 hover:border-ink"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="chip">
                    {categoryLabels[p.category] ?? p.category}
                  </span>
                  <span className="label text-grey">{p.year}</span>
                </div>
                <h3 className="mt-5 text-base font-heavy leading-[1.3] tracking-[-0.005em] text-ink transition-colors group-hover:text-orange">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-grey">
                  {p.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Prev / next */}
      <section className="shell border-t border-ink/15 py-8">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            {prevProject && (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="group inline-flex flex-col gap-2"
              >
                <span className="label text-grey">Previous</span>
                <span className="inline-flex items-center gap-2 text-base font-medium transition-colors group-hover:text-orange">
                  <ArrowLeft size={15} />
                  {prevProject.title}
                </span>
              </Link>
            )}
          </div>
          <div className="sm:text-right">
            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group inline-flex flex-col gap-2"
              >
                <span className="label text-grey">Next</span>
                <span className="inline-flex items-center gap-2 text-base font-medium transition-colors group-hover:text-orange sm:justify-end">
                  {nextProject.title}
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {zoomIndex !== null && project.contentPages && (
        <div
          className="fixed inset-0 z-[100] overflow-auto bg-off-black"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} — page ${zoomIndex + 1}`}
          onClick={closeZoom}
        >
          <div className="flex min-h-full items-start justify-center px-4 py-16">
            <img
              src={project.contentPages[zoomIndex]}
              alt={`${project.title} — page ${zoomIndex + 1} of ${totalPages}`}
              className="block h-auto w-[min(1600px,100%)] bg-paper"
              onClick={(e) => e.stopPropagation()}
            />
          </div>

          <button
            type="button"
            onClick={closeZoom}
            className="label fixed right-4 top-4 z-[101] inline-flex items-center gap-2 border border-paper/40 bg-off-black px-3 py-2 text-paper transition-colors hover:bg-paper hover:text-ink"
            aria-label="Close"
          >
            Close <X size={13} />
          </button>

          {zoomIndex > 0 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepZoom(-1);
              }}
              className="label fixed left-4 top-1/2 z-[101] -translate-y-1/2 border border-paper/40 bg-off-black px-3 py-3 text-paper transition-colors hover:bg-paper hover:text-ink"
              aria-label="Previous page"
            >
              ← Prev
            </button>
          )}

          {zoomIndex < totalPages - 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepZoom(1);
              }}
              className="label fixed right-4 top-1/2 z-[101] -translate-y-1/2 border border-paper/40 bg-off-black px-3 py-3 text-paper transition-colors hover:bg-paper hover:text-ink"
              aria-label="Next page"
            >
              Next →
            </button>
          )}

          <div className="label fixed bottom-4 left-1/2 z-[101] -translate-x-1/2 border border-paper/40 bg-off-black px-3 py-1.5 text-paper">
            {String(zoomIndex + 1).padStart(2, "0")} /{" "}
            {String(totalPages).padStart(2, "0")}
          </div>
        </div>
      )}
    </>
  );
}
