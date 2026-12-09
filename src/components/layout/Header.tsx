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
    <header className="sticky top-0 z-50 border-b border-ink bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-shell items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center border border-ink bg-ink text-[11px] font-semibold tracking-[0.08em] text-paper">
            MW
          </span>
          <span className="text-sm font-medium tracking-[-0.01em]">
            Mingju Wu
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`label transition-colors ${
                isActive(link.href)
                  ? "text-orange"
                  : "text-grey hover:text-ink"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          className="label border border-ink px-3 py-2 md:hidden"
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </div>

      {isOpen && (
        <nav id="mobile-nav" className="border-t border-ink/15 bg-paper md:hidden">
          <div className="mx-auto flex max-w-shell flex-col px-6">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-baseline justify-between border-b border-ink/15 py-4 text-2xl font-medium tracking-[-0.02em] last:border-b-0"
              >
                {link.label}
                <span className="label text-grey">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
