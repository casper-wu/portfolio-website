"use client";

import Link from "next/link";
import IndexRow from "@/components/ui/IndexRow";
import { projects, categories } from "@/lib/projects";

const featuredSlugs = [
  "mediplus",
  "ai-perfume-commercial",
  "revival-of-coastal-living",
  "urban-archive-2024",
];

const fields = [
  {
    title: "UI/UX Design",
    description:
      "User-centered digital products, enterprise systems, and brand experiences that are functional and delightful.",
    items: [
      "Product Design",
      "UX Design",
      "Design Systems",
      "User Research",
      "Prototyping",
      "Visual Design",
    ],
  },
  {
    title: "Multimedia Design",
    description:
      "AI-driven video production, poster design, and visual storytelling that capture attention and communicate ideas with impact.",
    items: [
      "Video Production",
      "Poster Design",
      "AI Content Creation",
      "Visual Storytelling",
      "Brand Identity",
      "Motion Graphics",
    ],
  },
  {
    title: "Urban Design",
    description:
      "Master planning, urban renewal, and community-driven design strategies that create vibrant, sustainable, and inclusive public spaces.",
    items: [
      "Master Planning",
      "Urban Renewal",
      "Public Space Design",
      "Community Engagement",
      "GIS Analysis",
      "3D Modeling",
    ],
  },
];

const categoryLabel = (value: string) =>
  categories.find((c) => c.value === value)?.label ?? value;

export default function Home() {
  const featured = featuredSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter(Boolean) as typeof projects;

  return (
    <>
      {/* Hero */}
      <section className="container-x pt-10 md:pt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 rise">
          <span className="label text-grey">Portfolio 2026</span>
          <span className="label text-grey">Multi-disciplinary Designer</span>
          <span className="label text-grey">Hong Kong</span>
        </div>

        <h1 className="mt-10 md:mt-16 display rise">
          Wu
          <br />
          <span className="outline-type">Mingju</span>
        </h1>

        <div className="mt-10 md:mt-16 grid gap-10 border-t border-ink/15 pt-8 md:grid-cols-[1fr_auto] md:items-end">
          <p className="body-lg max-w-[36ch]">
            Creating value through <span className="text-orange">people-centered</span>{" "}
            design — across urban space, digital product, and moving image.
          </p>
          <div className="flex items-end justify-between gap-10 md:flex-col md:items-end md:gap-4">
            <img
              src="/images/profile.jpg"
              alt="Portrait of Wu Mingju"
              className="h-32 w-24 md:h-40 md:w-32 object-cover"
            />
            <span className="label text-grey">01 / {projects.length} Projects</span>
          </div>
        </div>
      </section>

      {/* Fields */}
      <section className="container-x section">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-ink/15 pt-6">
          <span className="label text-grey">02 / Fields</span>
          <span className="label text-grey">Three fields, one vision</span>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {fields.map((field, i) => (
            <div key={field.title} className="border-t border-ink/15 pt-6">
              <div className="flex items-baseline justify-between">
                <span className="label text-grey">0{i + 1}</span>
                <span className="label text-grey">{field.items.length} Skills</span>
              </div>
              <h2 className="mt-8 text-[clamp(1.6rem,2.6vw,2.5rem)] font-medium leading-none tracking-[-0.03em]">
                {field.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink/80">
                {field.description}
              </p>
              <ul className="mt-8 flex flex-col gap-2">
                {field.items.map((item) => (
                  <li key={item} className="label text-grey">
                    — {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Selected work */}
      <section className="container-x section">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-ink/15 pt-6">
          <span className="label text-grey">03 / Selected Work</span>
          <Link
            href="/projects"
            className="label text-ink transition-colors hover:text-orange"
          >
            All projects →
          </Link>
        </div>

        <div className="mt-10 border-t border-ink/15">
          {featured.map((project, i) => (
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
      </section>

      {/* Contact */}
      <section className="container-x section pb-20 md:pb-32">
        <div className="border-t border-ink/15 pt-10">
          <span className="label text-grey">04 / Contact</span>
          <h2 className="mt-10 display-sm">
            Let’s create
            <br />
            <span className="outline-type">together</span>
          </h2>
          <div className="mt-12 grid gap-8 border-t border-ink/15 pt-8 md:grid-cols-2">
            <a
              href="mailto:Mingju.Wu2003@outlook.com"
              className="subhead link-underline break-words"
            >
              Mingju.Wu2003@outlook.com
            </a>
            <div className="flex flex-col gap-3 md:items-end">
              <a
                href="tel:+85255470469"
                className="label text-grey transition-colors hover:text-orange"
              >
                +852 5547 0469
              </a>
              <Link
                href="/about"
                className="label text-ink transition-colors hover:text-orange"
              >
                About →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
