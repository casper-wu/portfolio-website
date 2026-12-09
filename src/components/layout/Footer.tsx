import Link from "next/link";

const index = [
  { href: "/projects", label: "Projects" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-ink">
      <div className="mx-auto max-w-shell px-6 py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center border border-ink bg-ink text-[11px] font-semibold tracking-[0.08em] text-paper">
                MW
              </span>
              <span className="text-sm font-medium">Mingju Wu</span>
            </div>
            <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-grey">
              Multi-disciplinary designer creating value through people-centered
              design — across urban, digital, and multimedia disciplines.
            </p>
          </div>

          <div>
            <h2 className="label text-grey">Index</h2>
            <div className="mt-4 flex flex-col gap-2">
              {index.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="label text-ink transition-colors hover:text-orange"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="label text-grey">Contact</h2>
            <div className="mt-4 flex flex-col gap-2">
              <a
                href="mailto:Mingju.Wu2003@outlook.com"
                className="label text-ink transition-colors hover:text-orange"
              >
                Email
              </a>
              <span className="label text-grey">+852 5547 0469</span>
              <span className="label text-grey">Hong Kong</span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ink/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="label text-grey">
            © {new Date().getFullYear()} Mingju Wu. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="label text-grey">Design &amp; Built with Play</span>
            <span className="label text-grey">Urban + Digital</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
