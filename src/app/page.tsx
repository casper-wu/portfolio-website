"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Marquee from "@/components/ui/Marquee";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { projects } from "@/lib/projects";

const fields = [
  {
    index: "01",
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
    index: "02",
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
    index: "03",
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

const featuredSlugs = [
  "mediplus",
  "ai-perfume-commercial",
  "revival-of-coastal-living",
  "allwalks-ui-design",
  "neon-pulse",
  "revival-of-three-flowers",
  "enterprise-management-system",
  "ugc-cosmetics-advertisement",
  "ties-of-harmony",
];

const categoryLabel: Record<string, string> = {
  "ui-ux": "UI/UX",
  multimedia: "Multimedia",
  "urban-design": "Urban Design",
};

export default function Home() {
  const featured = featuredSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter(Boolean) as typeof projects;

  return (
    <>
      {/* Hero */}
      <section className="shell border-b border-ink/15 py-12 md:py-20">
        <div className="grid items-center gap-12 md:grid-cols-[1.15fr_0.85fr] md:gap-16">
          <div>
            <Reveal y={16}>
              <span className="chip">Multi-disciplinary Designer</span>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-6 text-[clamp(2.6rem,5.4vw,4.6rem)] font-bold leading-[1.02] tracking-[-0.035em] text-ink">
                Creating value through{" "}
                <span className="display-outline">people-centered design</span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-7 max-w-[46ch] text-base leading-relaxed text-grey">
                What sets me apart is the ability to approach problems from
                multiple perspectives with the same design rigor, creating work
                that is not only visually compelling but also deeply functional
                and grounded in real user needs.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link href="/projects" className="w-full sm:w-auto">
                  <Button className="group/btn w-full sm:w-auto">
                    View Projects
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover/btn:translate-x-1"
                    />
                  </Button>
                </Link>
                <Link href="/portfolio" className="w-full sm:w-auto">
                  <Button variant="secondary" className="w-full sm:w-auto">
                    Download Portfolio
                  </Button>
                </Link>
                <Link href="/about" className="w-full sm:w-auto">
                  <Button variant="secondary" className="w-full sm:w-auto">
                    About Me
                  </Button>
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.18} y={40}>
            <div className="md:pl-6">
              <figure className="media-zoom overflow-hidden border border-ink">
                <img
                  src="/images/profile_color.jpg"
                  alt="Mingju Wu"
                  className="aspect-[4/5] w-full object-cover"
                />
                <figcaption className="flex items-center justify-between gap-4 border-t border-ink px-3 py-2">
                  <span className="label text-ink">Wu Mingju</span>
                  <span className="label text-grey">City + Digital</span>
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>
      </section>

      <Marquee />

      {/* Fields */}
      <section className="shell section-pad">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink pb-4">
            <h2 className="text-[clamp(1.8rem,3.2vw,2.6rem)] font-heavy leading-[1.12] tracking-[-0.02em] text-ink">
              <span className="display-outline">Three Fields, One Vision</span>
            </h2>
            <p className="max-w-[46ch] text-sm leading-relaxed text-grey">
              From digital interfaces to multimedia storytelling to urban spaces,
              I bring integrated design thinking across disciplines.
            </p>
          </div>
        </Reveal>

        <RevealGroup className="mt-10 grid gap-5 md:grid-cols-3">
          {fields.map((field) => (
            <RevealItem key={field.title} className="h-full">
              <article className="card-lift flex h-full flex-col border border-ink/20 p-6 hover:border-ink">
                <div className="flex items-baseline justify-between">
                  <span className="label text-grey">{field.index}</span>
                  <span className="label text-grey">
                    {String(field.items.length).padStart(2, "0")} skills
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-heavy leading-[1.15] tracking-[-0.01em] text-ink">
                  {field.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-grey">
                  {field.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-ink/15 pt-6">
                  {field.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* Featured */}
      <section className="border-y border-ink/15 bg-[#f4f4f1]">
        <div className="shell section-pad">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-[clamp(1.8rem,3.2vw,2.6rem)] font-heavy leading-[1.12] tracking-[-0.02em] text-ink">
                  <span className="display-outline">Featured Work</span>
                </h2>
                <p className="mt-3 text-sm text-grey">
                  A selection of recent projects across all three disciplines.
                </p>
              </div>
              <Link
                href="/projects"
                className="label group inline-flex items-center gap-2 border border-ink px-4 py-2 transition-colors hover:bg-ink hover:text-paper"
              >
                View All
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>

          <RevealGroup className="mt-10 grid gap-5 md:grid-cols-3">
            {featured.map((project) => (
              <RevealItem key={project.slug} className="h-full">
                <Link
                  href={"/projects/" + project.slug}
                  className="group card-lift flex h-full flex-col border border-ink/20 bg-paper hover:border-ink"
                >
                  <div className="media-zoom h-44 overflow-hidden border-b border-ink/20">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-3">
                      <span className="chip">
                        {categoryLabel[project.category] ?? project.category}
                      </span>
                      <span className="label text-grey">{project.year}</span>
                    </div>

                    <h3 className="mt-4 text-[1.1rem] font-heavy leading-[1.25] tracking-[-0.005em] text-ink transition-colors group-hover:text-orange">
                      {project.title}
                    </h3>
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
        </div>
      </section>

      {/* CTA */}
      <section className="shell section-pad">
        <Reveal>
          <div className="border border-ink p-8 md:p-12">
            <span className="label text-grey">Contact</span>
            <h2 className="mt-5 text-[clamp(1.6rem,2.9vw,2.2rem)] font-heavy leading-[1.05] tracking-[-0.02em] text-ink">
              Let&rsquo;s Create Together
            </h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-grey">
              Whether it&rsquo;s a digital product or an urban intervention,
              I&rsquo;d love to hear about your project.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-3 border-t border-ink/15 pt-6">
              <a
                href="mailto:Mingju.Wu2003@outlook.com"
                className="text-lg font-medium link-underline md:text-xl"
              >
                Mingju.Wu2003@outlook.com
              </a>
              <a
                href="tel:+85255470469"
                className="label text-grey transition-colors hover:text-orange"
              >
                +852 5547 0469
              </a>
              <Link
                href="/about"
                className="label group inline-flex items-center gap-2 text-ink transition-colors hover:text-orange"
              >
                About
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
