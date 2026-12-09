"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50 border-b border-ink bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-shell items-center justify-between px-6">
        <Link href="/" className="group flex items-center gap-3">
          <motion.span
            whileHover={{ rotate: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className="flex h-8 w-8 items-center justify-center border border-ink bg-ink text-[11px] font-semibold tracking-[0.08em] text-paper transition-colors group-hover:bg-orange group-hover:text-paper"
          >
            MW
          </motion.span>
          <span
            className="display-outline text-[19px] font-bold leading-none tracking-[-0.02em]"
            style={{ WebkitTextStrokeWidth: "1.05px" }}
          >
            Mingju Wu
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex lg:gap-9">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-active={isActive(link.href)}
              className={
                "nav-link font-heavy text-[13px] uppercase leading-none tracking-[0.04em] transition-colors " +
                (isActive(link.href) ? "text-orange" : "text-ink hover:text-orange")
              }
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
          className="label border border-ink px-3 py-2 transition-colors hover:bg-ink hover:text-paper md:hidden"
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.nav
            id="mobile-nav"
            key="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-ink/15 bg-paper md:hidden"
          >
            <div className="mx-auto flex max-w-shell flex-col px-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.06, duration: 0.35 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-baseline justify-between border-b border-ink/15 py-4 font-heavy text-[1.6rem] uppercase tracking-[0.01em] transition-colors hover:text-orange"
                  >
                    {link.label}
                    <span className="label text-grey">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
