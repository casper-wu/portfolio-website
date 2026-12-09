"use client";

import { useState } from "react";
import Link from "next/link";
import { projects, categories, type ProjectCategory } from "@/lib/projects";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import Marquee from "@/components/ui/Marquee";

const filters: { value: ProjectCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  ...categories
    .filter((c) => (c.value as string) !== "all")
    .map((c) => ({ value: c.value, label: c.label })),
];

const categoryLabel = (value: string) =>
  categories.find((c) => c.value === value)?.label ?? value;

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | "all">("all");

  const filtered =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <>
      <section className="shell border-b border-ink/15 py-12 md:py-16">
        <Reveal y={14}>
          <span className="label text-grey">Archive — 2021—2026</span>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="mt-4 text-[clamp(2.6rem,5vw,4.2rem)] font-bold leading-[1.06] tracking-[-0.035em]">
            <span className="display-outline">Projects</span>
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-grey">
            A collection of work spanning UI/UX design, urban design, and
            multimedia design — exploring the intersection of people,
            technology, and place.
          </p>
        </Reveal>
      </section>

      <Marquee />

      <section className="shell section-pad">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink pb-4">
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                aria-pressed={activeFilter === filter.value}
                className={
                  "label border px-3.5 py-2 transition-all duration-300 " +
                  (activeFilter === filter.value
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/20 text-grey hover:border-ink hover:text-ink")
                }
              >
                {filter.label}
              </button>
            ))}
          </div>

          <span className="label text-grey">
            {String(filtered.length).padStart(2, "0")} shown
          </span>
        </div>

        <RevealGroup
          key={activeFilter}
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((project) => (
            <RevealItem key={project.slug} className="h-full">
              <Link
                href={"/projects/" + project.slug}
                className="group card-lift flex h-full flex-col border border-ink/20 bg-paper hover:border-ink"
              >
                <div className="media-zoom h-44 overflow-hidden border-b border-ink/15 bg-rule">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-3">
                    <span className="chip">{categoryLabel(project.category)}</span>
                    <span className="label text-grey">{project.year}</span>
                  </div>

                  <h2 className="mt-4 text-[1.1rem] font-heavy leading-[1.25] tracking-[-0.005em] text-ink transition-colors group-hover:text-orange">
                    {project.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-grey">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-ink/15 pt-4">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="label text-grey">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>

        {filtered.length === 0 && (
          <p className="label py-20 text-grey">No projects in this category.</p>
        )}
      </section>
    </>
  );
}
