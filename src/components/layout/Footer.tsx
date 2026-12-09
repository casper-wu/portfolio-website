import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink/15">
      <div className="container-x py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="label text-grey">Wu Mingju — Multi-disciplinary Designer</p>
            <a
              href="mailto:Mingju.Wu2003@outlook.com"
              className="mt-6 inline-block text-[clamp(1.5rem,3.4vw,3rem)] font-medium leading-none tracking-[-0.03em] hover:text-orange transition-colors"
            >
              Mingju.Wu2003@outlook.com
            </a>
          </div>

          <div>
            <p className="label text-grey mb-4">Index</p>
            <div className="flex flex-col gap-2">
              {[
                { href: "/projects", label: "Projects" },
                { href: "/portfolio", label: "Portfolio" },
                { href: "/about", label: "About" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="label text-ink hover:text-orange transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="label text-grey mb-4">Contact</p>
            <div className="flex flex-col gap-2">
              <a
                href="tel:+85255470469"
                className="label text-ink hover:text-orange transition-colors"
              >
                +852 5547 0469
              </a>
              <span className="label text-ink">Hong Kong</span>
            </div>
          </div>
        </div>

        <div className="mt-12 md:mt-16 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-ink/15 pt-6">
          <span className="label text-grey">
            © {year} Wu Mingju. All rights reserved.
          </span>
          <span className="label text-grey">Urban + Digital</span>
        </div>
      </div>
    </footer>
  );
}
