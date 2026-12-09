"use client";

import { useState } from "react";
import IndexRow from "@/components/ui/IndexRow";
import { projects, categories, type ProjectCategory } from "@/lib/projects";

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
      <section className="container-x pt-12 md:pt-20">
        <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
          <span className="label text-grey">02 / Archive</span>
          <span className="label text-grey">{projects.length} Projects</span>
          <span className="label text-grey">2021—2026</span>
        </div>

        <h1 className="mt-8 md:mt-12 display-sm">Projects</h1>

        <p className="mt-8 md:mt-12 body-lg max-w-[54ch]">
          A collection of work spanning UI/UX design, urban design, and multimedia
          design — exploring the intersection of people, technology, and place.
        </p>
      </section>

      <section className="container-x section">
        <div className="flex flex-wrap items-baseline gap-x-8 gap-y-3 border-y border-ink/15 py-4">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              onClick={() => setActiveFilter(filter.value)}
              aria-pressed={activeFilter === filter.value}
              className={`label transition-colors ${
                activeFilter === filter.value
                  ? "text-orange"
                  : "text-grey hover:text-ink"
              }`}
            >
              {filter.label}
            </button>
          ))}
          <span className="label ml-auto w-full text-right text-grey sm:w-auto">
            {String(filtered.length).padStart(2, "0")} Shown
          </span>
        </div>

        <div className="mt-2">
          {filtered.map((project, i) => (
            <IndexRow
              key={project.slug}
              index={String(i + 1).padStart(2, "0")}
              title={project.title}
              category={categoryLabel(project.category)}
              year={project.year}
              href={`/projects/${project.slug}`}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="label py-20 text-grey">No projects in this category.</p>
        )}
      </section>
    </>
  );
}
