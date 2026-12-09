"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import IndexRow from "@/components/ui/IndexRow";
import { getProjectBySlug, projects, categories } from "@/lib/projects";

const categoryLabel = (value: string) =>
  categories.find((c) => c.value === value)?.label ?? value;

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
      <div className="container-x py-24">
        <span className="label text-grey">404</span>
        <h1 className="mt-6 display-sm">Project not found</h1>
        <p className="mt-6 body-lg max-w-[46ch] text-ink/70">
          The project you’re looking for doesn’t exist.
        </p>
        <Link
          href="/projects"
          className="mt-10 inline-block label text-ink hover:text-orange transition-colors"
        >
          ← All projects
        </Link>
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

  const hasRealImage =
    project.image && !project.image.startsWith("/images/placeholder-");

  return (
    <>
      {/* Top line */}
      <div className="container-x flex items-center justify-between gap-4 pt-8">
        <Link
          href="/projects"
          className="label text-grey transition-colors hover:text-orange"
        >
          ← All projects
        </Link>
        <span className="label text-grey">
          {String(currentIndex + 1).padStart(2, "0")} /{" "}
          {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      {/* Title block */}
      <section className="container-x pt-10 md:pt-16">
        <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2">
          <span className="label text-grey">{categoryLabel(project.category)}</span>
          <span className="label text-grey">{project.year}</span>
          <span className="label text-grey">{project.role}</span>
        </div>
        <h1 className="mt-8 md:mt-12 display-sm max-w-[24ch]">{project.title}</h1>
        <p className="mt-8 md:mt-12 body-lg max-w-[56ch]">{project.description}</p>
      </section>

      {/* Media */}
      <section className="container-x mt-12 md:mt-16">
        <figure>
          {project.mediaType === "video" && project.mediaSrc ? (
            <video
              src={project.mediaSrc}
              controls
              playsInline
              className="w-full max-h-[80vh] bg-off-black"
            />
          ) : hasRealImage ? (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-auto max-h-[80vh] object-contain"
            />
          ) : (
            <div className="border-t border-ink/15 py-20">
              <p className="label text-grey">Image pending</p>
              <p className="mt-4 text-base text-ink/60">
                Replace {project.image} with a screenshot or rendering.
              </p>
            </div>
          )}
          <figcaption className="label mt-4 text-grey">
            Fig. 01 — {project.mediaType === "video" ? "Video" : "Cover"} ·{" "}
            {project.title}
          </figcaption>
        </figure>
      </section>

      {/* Details + description */}
      <section className="container-x section">
        <div className="grid gap-12 border-t border-ink/15 pt-8 md:grid-cols-[260px_1fr] md:gap-16">
          <div>
            <p className="label text-grey">Details</p>
            <dl className="mt-8 flex flex-col">
              {[
                { term: "Role", value: project.role },
                { term: "Duration", value: project.duration },
                { term: "Tools", value: project.tools.join(", ") },
                { term: "Year", value: project.year },
              ].map((row) => (
                <div key={row.term} className="border-b border-ink/15 py-4">
                  <dt className="label text-grey">{row.term}</dt>
                  <dd className="mt-2 text-base leading-relaxed">{row.value}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-10 label text-grey">Tags</p>
            <ul className="mt-4 flex flex-col gap-2">
              {project.tags.map((tag) => (
                <li key={tag} className="label text-ink">
                  — {tag}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label text-grey">About this project</p>
            <p className="mt-8 body-lg max-w-[62ch] leading-relaxed">
              {project.fullDescription}
            </p>

            {"workflowImage" in project && project.workflowImage && (
              <figure className="mt-14">
                <img
                  src={project.workflowImage}
                  alt={`${project.title} workflow`}
                  className="w-full max-w-[720px] h-auto"
                />
                <figcaption className="label mt-3 text-grey">
                  Fig. 02 — Workflow
                </figcaption>
              </figure>
            )}

            {project.images.length > 0 && (
              <div className="mt-14 grid gap-8 sm:grid-cols-2">
                {project.images.map((img, i) => (
                  <figure key={img}>
                    <img
                      src={img}
                      alt={`${project.title} process image ${i + 1}`}
                      className="w-full h-auto"
                    />
                    <figcaption className="label mt-3 text-grey">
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
        <section className="container-x section">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-ink/15 pt-6">
            <span className="label text-grey">Full case study</span>
            <span className="label text-grey">{totalPages} pages</span>
          </div>
          <p className="mt-6 max-w-[52ch] text-base text-ink/70">
            The complete project. Click any page to view it larger — arrow keys
            move through the pages, Escape closes.
          </p>

          <div className="mx-auto mt-12 flex max-w-[1100px] flex-col gap-6">
            {project.contentPages.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setZoomIndex(i)}
                className="group block w-full cursor-zoom-in text-left"
                aria-label={`View page ${i + 1} of ${totalPages} larger`}
              >
                <img
                  src={src}
                  alt={`${project.title} — page ${i + 1} of ${totalPages}`}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className="block w-full h-auto"
                />
                <span className="label mt-2 block text-grey transition-colors group-hover:text-orange">
                  {String(i + 1).padStart(2, "0")} /{" "}
                  {String(totalPages).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Related */}
      {related.length > 0 && (
        <section className="container-x section">
          <div className="border-t border-ink/15 pt-6">
            <span className="label text-grey">
              More {categoryLabel(project.category)} projects
            </span>
          </div>
          <div className="mt-8 border-t border-ink/15">
            {related.map((p, i) => (
              <IndexRow
                key={p.slug}
                index={String(i + 1).padStart(2, "0")}
                title={p.title}
                category={categoryLabel(p.category)}
                year={p.year}
                href={`/projects/${p.slug}`}
              />
            ))}
          </div>
        </section>
      )}

      {/* Prev / next */}
      <section className="container-x pb-20 md:pb-28">
        <div className="flex flex-wrap items-start justify-between gap-8 border-t border-ink/15 pt-6">
          <div className="min-w-0">
            {prevProject && (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="group block"
              >
                <span className="label text-grey">← Previous</span>
                <p className="mt-2 text-[clamp(1.25rem,2.2vw,1.875rem)] font-medium leading-tight tracking-[-0.02em] transition-colors group-hover:text-orange">
                  {prevProject.title}
                </p>
              </Link>
            )}
          </div>
          <div className="min-w-0 text-right">
            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group block"
              >
                <span className="label text-grey">Next →</span>
                <p className="mt-2 text-[clamp(1.25rem,2.2vw,1.875rem)] font-medium leading-tight tracking-[-0.02em] transition-colors group-hover:text-orange">
                  {nextProject.title}
                </p>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Case-study lightbox */}
      {zoomIndex !== null && project.contentPages && (
        <div
          className="fixed inset-0 z-[100] overflow-auto bg-off-black"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} — page ${zoomIndex + 1} of ${totalPages}`}
          onClick={closeZoom}
        >
          <div className="flex min-h-full items-start justify-center px-4 py-16 md:px-16">
            <img
              src={project.contentPages[zoomIndex]}
              alt={`${project.title} — page ${zoomIndex + 1} of ${totalPages}`}
              className="block h-auto w-[min(1600px,100%)] bg-paper"
              onClick={(e) => e.stopPropagation()}
            />
          </div>

          <div className="fixed left-0 right-0 top-0 z-[101] flex items-center justify-between px-4 py-4 md:px-8">
            <span className="label text-orange">
              {String(zoomIndex + 1).padStart(2, "0")} /{" "}
              {String(totalPages).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={closeZoom}
              className="label text-paper transition-colors hover:text-orange"
            >
              Close ✕
            </button>
          </div>

          {zoomIndex > 0 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepZoom(-1);
              }}
              className="fixed left-3 top-1/2 z-[101] -translate-y-1/2 px-3 py-2 text-2xl text-paper transition-colors hover:text-orange md:left-6"
              aria-label="Previous page"
            >
              ←
            </button>
          )}

          {zoomIndex < totalPages - 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepZoom(1);
              }}
              className="fixed right-3 top-1/2 z-[101] -translate-y-1/2 px-3 py-2 text-2xl text-paper transition-colors hover:text-orange md:right-6"
              aria-label="Next page"
            >
              →
            </button>
          )}
        </div>
      )}
    </>
  );
}
