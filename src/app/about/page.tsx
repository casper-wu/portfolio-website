"use client";

const skills = [
  {
    category: "Design & Creative",
    items: ["Figma", "Adobe Creative Suite (Ps, Ai, Id, Pr, Ae)", "Canva"],
  },
  {
    category: "3D Modeling & Spatial",
    items: [
      "Rhino 3D",
      "SketchUp",
      "AutoCAD",
      "Lumion",
      "D5 Renderer",
      "ArcGIS Pro",
    ],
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
    year: "06/2026—08/2026",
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
    year: "2025—2027",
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
    year: "03/2024—05/2024",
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
      "Supported document management and financial auditing across the project’s delivery phase.",
    ],
  },
  {
    year: "2021—2025",
    title: "B.A. Urban Planning and Design",
    org: "Xi’an Jiaotong-Liverpool University",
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
    meta: "Oct 2021 — Oct 2022",
    description:
      "Led the club’s recruitment and promotional work as head of the secretary department, growing membership and running two campus exhibition events.",
    highlights: [
      "Planned the annual recruitment process end-to-end and led production of all promotional materials, bringing in 300+ new members.",
      "Co-planned two anime exhibition events, directing the design of their promotional materials.",
      "Ran secretary department operations across a full year — meeting records, member tracking, and internal communications.",
    ],
  },
  {
    title:
      "Quantitative Study on the Emotional Value of Human-Wildlife Connections in High-Density Urban Environments",
    meta: "Research Assistant · Dec 2023 — Jan 2024",
    description:
      "Investigated how interactions with wildlife in dense urban settings contribute to emotional well-being and quality of life for city residents.",
    highlights: [
      "Supported survey design and data collection on residents’ emotional responses to urban wildlife.",
      "Assisted quantitative analysis linking wildlife exposure to reported well-being outcomes.",
    ],
  },
  {
    title: "Investigation Project on Cross-Language Plagiarism",
    meta: "Research Assistant · Feb — May 2024",
    description:
      "Examined cross-language plagiarism detection methods and their application in academic integrity contexts.",
    highlights: [
      "Reviewed detection methods and compared how each handled cross-language cases.",
      "Compiled findings into reference material supporting academic integrity practice.",
    ],
  },
];

const facts = [
  {
    term: "Location",
    value: "Hong Kong",
  },
  {
    term: "Education",
    value: "M.Sc. Urban Design @ CUHK (2025-2027)\nB.A. Urban Planning @ XJTLU (2021-2025)",
  },
  {
    term: "Languages",
    value: "Chinese (Mother Tongue)\nEnglish (IELTS 6.5)",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="container-x pt-12 md:pt-20">
        <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
          <span className="label text-grey">05 / About</span>
          <span className="label text-grey">Wu Mingju (Casper)</span>
          <span className="label text-grey">Open to work</span>
        </div>

        <h1 className="mt-8 md:mt-14 display-sm max-w-[24ch]">
          Humanistic concern, <span className="text-orange">rational</span>{" "}
          analysis.
        </h1>
      </section>

      {/* Bio */}
      <section className="container-x section">
        <div className="grid gap-12 border-t border-ink/15 pt-8 md:grid-cols-[1fr_280px] md:gap-16">
          <div className="flex flex-col gap-6">
            <p className="body-lg max-w-[54ch]">
              I’m Wu Mingju (Casper) — currently pursuing a Master of Urban
              Design at The Chinese University of Hong Kong, building on a
              Bachelor’s degree in Urban Planning and Design from Xi’an
              Jiaotong-Liverpool University.
            </p>
            <p className="max-w-[62ch] text-base leading-relaxed text-ink/75">
              I focus on translating research into implementable solutions
              through strong analytical thinking, design proficiency, and
              user-centered methodologies. I’m experienced in managing the
              complete workflow — from investigation and data analysis to
              strategy formulation, prototyping, and final delivery.
            </p>
            <p className="max-w-[62ch] text-base leading-relaxed text-ink/75">
              What sets me apart is the ability to approach problems from
              multiple perspectives with the same design rigor, creating work
              that is not only visually compelling but also deeply functional
              and grounded in real user needs.
            </p>
          </div>

          <figure>
            <img
              src="/images/profile.jpg"
              alt="Portrait of Wu Mingju"
              className="w-full max-w-[280px] h-auto object-cover"
            />
            <figcaption className="label mt-3 text-grey">
              Wu Mingju — Hong Kong
            </figcaption>
          </figure>
        </div>

        {/* Facts */}
        <dl className="mt-16 grid gap-8 border-t border-ink/15 pt-8 md:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.term}>
              <dt className="label text-grey">{fact.term}</dt>
              <dd className="mt-3 text-base leading-relaxed whitespace-pre-line">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Skills */}
      <section className="container-x section">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-ink/15 pt-6">
          <span className="label text-grey">Skills</span>
          <span className="label text-grey">Four toolkits</span>
        </div>

        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 md:gap-8">
          {skills.map((group, i) => (
            <div key={group.category} className="border-t border-ink/15 pt-6">
              <div className="flex items-baseline justify-between">
                <span className="label text-grey">0{i + 1}</span>
                <span className="label text-grey">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </div>
              <h2 className="mt-6 text-[clamp(1.25rem,1.9vw,1.75rem)] font-medium leading-tight tracking-[-0.02em]">
                {group.category}
              </h2>
              <ul className="mt-6 flex flex-col gap-2">
                {group.items.map((item) => (
                  <li key={item} className="label text-grey">
                    — {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="container-x section">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-ink/15 pt-6">
          <span className="label text-grey">Experience & Education</span>
          <span className="label text-grey">{timeline.length} entries</span>
        </div>

        <div className="mt-10 flex flex-col">
          {timeline.map((item) => (
            <article
              key={`${item.year}-${item.title}`}
              className="grid gap-4 border-t border-ink/15 py-8 md:grid-cols-[200px_1fr] md:gap-10"
            >
              <div className="flex flex-col gap-1">
                <span className="label text-ink">{item.year}</span>
                <span className="label text-grey">{item.type}</span>
                <span className="label text-grey">{item.location}</span>
              </div>

              <div>
                <h3 className="text-[clamp(1.35rem,2.2vw,2rem)] font-medium leading-tight tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="mt-2 text-base text-ink/75">{item.org}</p>
                <p className="mt-4 max-w-[64ch] text-base leading-relaxed text-ink/70">
                  {item.description}
                </p>
                {item.highlights.length > 0 && (
                  <ul className="mt-6 flex max-w-[64ch] flex-col gap-2">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="text-base leading-relaxed text-ink/70"
                      >
                        — {point}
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
      <section className="container-x section">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-ink/15 pt-6">
          <span className="label text-grey">Campus Experience</span>
          <span className="label text-grey">{campus.length} entries</span>
        </div>

        <div className="mt-10 flex flex-col">
          {campus.map((item) => (
            <article
              key={item.title}
              className="grid gap-4 border-t border-ink/15 py-8 md:grid-cols-[200px_1fr] md:gap-10"
            >
              <span className="label text-ink">{item.meta}</span>
              <div>
                <h3 className="text-[clamp(1.15rem,1.8vw,1.5rem)] font-medium leading-tight tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-[64ch] text-base leading-relaxed text-ink/70">
                  {item.description}
                </p>
                <ul className="mt-4 flex max-w-[64ch] flex-col gap-2">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="text-base leading-relaxed text-ink/70"
                    >
                      — {point}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-x section pb-20 md:pb-32">
        <div className="border-t border-ink/15 pt-10">
          <span className="label text-grey">Contact</span>
          <h2 className="mt-10 display-sm">
            Want to work
            <br />
            <span className="text-orange">together?</span>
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
              <span className="label text-grey">Hong Kong</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
