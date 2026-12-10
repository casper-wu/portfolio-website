"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const skills = [
  {
    category: "Design & Creative",
    items: ["Figma", "Adobe Creative Suite (Ps, Ai, Id, Pr, Ae)", "Canva"],
  },
  {
    category: "3D Modeling & Spatial",
    items: ["Rhino 3D", "SketchUp", "AutoCAD", "Lumion", "D5 Renderer", "ArcGIS Pro"],
  },
  {
    category: "AI & Creative Tech",
    items: [
      "Vibe Coding (Claude Code)",
      "Kling AI",
      "Nano Banana",
      "GPT Image Generation",
      "Seedance",
      "Midjourney / ComfyUI",
    ],
  },
  {
    category: "Office & Productivity",
    items: ["Microsoft Office Suite", "WPS Office"],
  },
];

const timeline = [
  {
    year: "06/2026-08/2026",
    title: "AI Game Marketing & Design Intern",
    org: "AWIL Group Limited",
    location: "Hong Kong",
    type: "work",
    description:
      "Delivered AI-driven game marketing assets end-to-end across a three-month internship — concept art, game and website UI/UX, and AI-generated narrative — while building multi-agent AI workflows into a repeatable production pipeline.",
    highlights: [
      "Produced 120+ marketing and in-game assets — concept scenes, 30 narrative illustrations, a 32-panel comic series, 30+ material sets, and 200+ story entries with an 11-chapter world-building guide.",
      "Designed the in-game interaction UI (23 icons, 3 interface pages) and the official marketing website, and staged in-game scenes to produce 36 promotional screenshots for store and campaign use.",
      "Built multi-agent AI workflows and a motion component library that cut asset turnaround time by roughly 40% and gave the team a faster route to future marketing assets.",
      "Ran competitive research on the crafting and placement genre and supported the social-media calendar, reporting asset and engagement metrics in weekly strategy reviews.",
    ],
  },
  {
    year: "2025-2027",
    title: "M.Sc. Urban Design",
    org: "The Chinese University of Hong Kong",
    location: "Hong Kong",
    type: "education",
    description:
      "Advanced study in urban design and urban renewal, focusing on humanistic perspectives and rational analysis for creating vibrant, sustainable public spaces in high-density contexts.",
    highlights: [
      "Studio work on waterfront revitalisation and inclusive design for marginal urban communities, including the To Kwa Wan and Yau Ma Tei projects.",
      "Research emphasis on translating field investigation and data analysis into implementable spatial strategies.",
      "Coursework spanning urban renewal policy, public space design, and housing in dense cities.",
    ],
  },
  {
    year: "2024",
    title: "Summer Intern",
    org: "Suzhou Natural Resources and Planning Bureau",
    location: "Suzhou, China",
    type: "work",
    description:
      "Supported the Land-Use Planning Department by reviewing planning proposals and blueprints against local planning standards, and by compiling field research into usable records for planning decisions.",
    highlights: [
      "Reviewed 20+ planning proposals and architectural blueprints, verifying land-use indicators, floor-area ratios, and regulatory compliance.",
      "Conducted field research and digitised spatial data and site records into summary notes for the department.",
    ],
  },
  {
    year: "03/2024-05/2024",
    title: "Part-time Designer (Remote)",
    org: "Fu Bafang (Suzhou) Network Technology Company",
    location: "Suzhou, China",
    type: "work",
    description:
      "Designed app page prototypes and brand-aligned visual materials for a Suzhou technology company, covering the full path from structure and interaction logic to finished promotional assets.",
    highlights: [
      "Produced 10+ app page prototypes defining page structure, interaction flows, and key-page logic.",
      "Designed brand-aligned banners and posters and edited short promotional videos for company events.",
    ],
  },
  {
    year: "2023",
    title: "Summer Intern",
    org: "Chengkou County Jia Yangsheng Construction Engineering Consulting Center",
    location: "Chengkou, Chongqing, China",
    type: "work",
    description:
      "Supported the delivery of rural infrastructure projects, producing construction drawings and technical documentation while assisting with document management and financial audits.",
    highlights: [
      "Produced construction drawings and technical documentation for the Chengkou Village Road Hardening Project.",
      "Supported document management and financial auditing across the project's delivery phase.",
    ],
  },
  {
    year: "2021-2025",
    title: "B.A. Urban Planning and Design",
    org: "Xi'an Jiaotong-Liverpool University",
    location: "Suzhou, China",
    type: "education",
    description:
      "Foundation in urban planning, spatial design, and visual communication, with studio projects spanning community redevelopment, cultural heritage, and public space.",
    highlights: [
      "Studio projects covering community redevelopment, cultural heritage revival, and all-age-friendly public space in Suzhou.",
      "Built working skills across 3D modeling (Rhino, SketchUp), GIS analysis (ArcGIS Pro), and rendering (Lumion, D5 Renderer).",
      "Developed a visual communication and layout foundation that underpins later UI/UX and multimedia work.",
    ],
  },
];

const campus = [
  {
    title: "Secretary-General & Head of Secretary Dept., Anime Club",
    meta: "Oct 2021 – Oct 2022",
    description:
      "Led the club's recruitment and promotional work as head of the secretary department, growing membership and running two campus exhibition events.",
    highlights: [
      "Planned the annual recruitment process end-to-end and led production of all promotional materials, bringing in 300+ new members.",
      "Co-planned two anime exhibition events, directing the design of their promotional materials.",
      "Ran secretary department operations across a full year — meeting records, member tracking, and internal communications.",
    ],
  },
  {
    title:
      "Quantitative Study on the Emotional Value of Human-Wildlife Connections in High-Density Urban Environments",
    meta: "Research Assistant · Dec 2023 – Jan 2024",
    description:
      "Investigated how interactions with wildlife in dense urban settings contribute to emotional well-being and quality of life for city residents.",
    highlights: [
      "Supported survey design and data collection on residents' emotional responses to urban wildlife.",
      "Assisted quantitative analysis linking wildlife exposure to reported well-being outcomes.",
    ],
  },
  {
    title: "Investigation Project on Cross-Language Plagiarism",
    meta: "Research Assistant · Feb – May 2024",
    description:
      "Examined cross-language plagiarism detection methods and their application in academic integrity contexts.",
    highlights: [
      "Reviewed detection methods and compared how each handled cross-language cases.",
      "Compiled findings into reference material supporting academic integrity practice.",
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="shell border-b border-ink/15 py-12 md:py-16">
        <span className="label text-grey">About — Wu Mingju (Casper)</span>
        <h1 className="mt-4 max-w-[28ch] text-[clamp(2rem,4vw,3.3rem)] font-bold leading-[1.08] tracking-[-0.035em] text-ink">
          Starting with humanistic concern and rational analysis —{" "}
          <span className="display-outline">
            creating public value through design.
          </span>
        </h1>
      </section>

      <section className="shell section-pad">
        <div className="grid gap-6 md:grid-cols-[1.6fr_1fr] md:gap-10">
          <div className="border border-ink/20 p-6 md:p-8">
            <p className="text-base leading-relaxed md:text-lg">
              I&rsquo;m Wu Mingju (Casper) — currently pursuing a Master of Urban
              Design at The Chinese University of Hong Kong, building on a
              Bachelor&rsquo;s degree in Urban Planning and Design from
              Xi&rsquo;an Jiaotong-Liverpool University.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-grey md:text-base">
              I focus on translating research into implementable solutions
              through strong analytical thinking, design proficiency, and
              user-centered methodologies. I&rsquo;m experienced in managing the
              complete workflow — from investigation and data analysis to
              strategy formulation, prototyping, and final delivery.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-grey md:text-base">
              What sets me apart is the ability to approach problems from
              multiple perspectives with the same design rigor, creating work
              that is not only visually compelling but also deeply functional
              and grounded in real user needs.
            </p>
          </div>

          <figure className="border border-ink md:self-start">
            <img
              src="/images/profile_color.jpg"
              alt="Wu Mingju"
              className="aspect-square w-full object-cover"
            />
            <figcaption className="flex items-center justify-between gap-3 border-t border-ink px-3 py-2">
              <span className="label text-ink">Wu Mingju</span>
              <span className="label text-grey">Casper</span>
            </figcaption>
          </figure>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {[
            { label: "Location", value: "Hongkong" },
            {
              label: "Education",
              value:
                "M.Sc. Urban Design @ CUHK (2025-2027) · B.A. Urban Planning @ XJTLU (2021-2025)",
            },
            {
              label: "Languages",
              value: "Chinese (Mother Tongue) · English (IELTS 6.5)",
            },
          ].map((fact) => (
            <div key={fact.label} className="border border-ink/20 p-6">
              <span className="label text-grey">{fact.label}</span>
              <p className="mt-3 text-sm leading-relaxed">{fact.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="border-y border-ink/15 bg-[#f4f4f1]">
        <div className="shell section-pad">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink pb-4">
            <h2 className="text-[clamp(1.55rem,2.5vw,2rem)] font-heavy tracking-[-0.02em] text-ink">
              Skills &amp; Expertise
            </h2>
            <p className="max-w-[46ch] text-sm leading-relaxed text-grey">
              Proficiency across design, 3D modeling, AI tools, and office
              software — the hard skills that bring ideas to life.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((group, gi) => (
              <div key={group.category} className="card-lift border border-ink/20 bg-paper p-6 hover:border-ink">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="label text-grey">
                    {String(gi + 1).padStart(2, "0")}
                  </span>
                  <span className="label text-grey">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-4 text-[0.95rem] font-heavy tracking-[-0.005em]">
                  {group.category}
                </h3>
                <ul className="mt-4 space-y-2 border-t border-ink/15 pt-4">
                  {group.items.map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-grey">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="shell section-pad">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink pb-4">
          <h2 className="text-[clamp(1.55rem,2.5vw,2rem)] font-heavy tracking-[-0.02em] text-ink">
            Education &amp; Experience
          </h2>
          <span className="label text-grey">{timeline.length} entries</span>
        </div>

        <div className="mt-2">
          {timeline.map((item) => (
            <article
              key={`${item.year}-${item.title}`}
              className="grid gap-4 border-b border-ink/15 py-8 md:grid-cols-[190px_1fr] md:gap-10"
            >
              <div className="flex flex-col gap-2 md:pt-1">
                <span className="label text-grey">{item.year}</span>
                <span className="label text-ink">
                  {item.type === "education" ? "Education" : "Work"}
                </span>
                <span className="label text-grey">{item.location}</span>
              </div>

              <div>
                <h3 className="text-[1.05rem] font-heavy leading-[1.25] tracking-[-0.01em]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm font-medium">{item.org}</p>
                <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-grey">
                  {item.description}
                </p>

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="mt-4 max-w-[68ch] space-y-2 border-t border-ink/10 pt-4">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-sm leading-relaxed text-grey"
                      >
                        <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-ink/40" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Campus */}
      <section className="border-y border-ink/15 bg-[#f4f4f1]">
        <div className="shell section-pad">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink pb-4">
            <h2 className="text-[clamp(1.55rem,2.5vw,2rem)] font-heavy tracking-[-0.02em] text-ink">
              Campus Experience
            </h2>
            <p className="max-w-[46ch] text-sm leading-relaxed text-grey">
              Student leadership and research projects from my time on campus —
              building community and exploring urban environments.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {campus.map((item) => (
              <div key={item.title} className="card-lift border border-ink/20 bg-paper p-6 hover:border-ink">
                <span className="label text-grey">{item.meta}</span>
                <h3 className="mt-4 text-[0.95rem] font-heavy leading-[1.25] tracking-[-0.005em]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-grey">
                  {item.description}
                </p>
                <ul className="mt-4 space-y-2 border-t border-ink/15 pt-4">
                  {item.highlights.map((point) => (
                    <li key={point} className="text-sm leading-relaxed text-grey">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="shell section-pad">
        <div className="border border-ink p-8 md:p-12">
          <span className="label text-grey">Contact</span>
          <h2 className="mt-5 text-[clamp(1.6rem,2.9vw,2.2rem)] font-heavy leading-[1.05] tracking-[-0.02em] text-ink">
            Want to work together?
          </h2>
          <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-grey">
            I&rsquo;m always open to new projects, collaborations, and
            conversations.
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
              href="/projects"
              className="label inline-flex items-center gap-2 text-ink transition-colors hover:text-orange"
            >
              Projects <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
