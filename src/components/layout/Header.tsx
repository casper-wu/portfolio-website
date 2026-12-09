"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 bg-paper/90 backdrop-blur-sm border-b border-ink/15">
      <div className="container-x flex h-14 md:h-16 items-center justify-between">
        <Link href="/" className="label hover:text-orange transition-colors">
          Wu Mingju
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`label transition-colors hover:text-orange ${
                isActive(link.href) ? "text-orange" : "text-grey"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          className="md:hidden label text-grey hover:text-orange transition-colors"
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </div>

      {isOpen && (
        <nav id="mobile-nav" className="md:hidden border-t border-ink/15 bg-paper">
          <div className="container-x py-6 flex flex-col">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-baseline justify-between border-b border-ink/15 py-4"
              >
                <span
                  className={`text-[clamp(1.5rem,7vw,2.25rem)] font-medium tracking-[-0.03em] ${
                    isActive(link.href) ? "text-orange" : "text-ink"
                  }`}
                >
                  {link.label}
                </span>
                <span className="label text-grey">0{i + 2}</span>
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
