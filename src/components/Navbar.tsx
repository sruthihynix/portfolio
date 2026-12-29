"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { portfolio } from "@/src/content/portfolio";
import { ScrollProgress } from "./ScrollProgress";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/15 bg-[var(--cobalt)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1140px] items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-white transition-opacity hover:opacity-85"
          aria-label="Sruthi Suresh — back to top"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center bg-[var(--tape)] font-display text-lg font-black leading-none text-[var(--ink)]">
            S
          </span>
          <span className="text-sm font-bold tracking-[0.04em] uppercase">
            {portfolio.hero.name}
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {portfolio.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-bold text-white/90 transition-colors hover:text-[var(--tape)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center border border-white/30 text-white transition-colors hover:border-[var(--tape)] hover:text-[var(--tape)] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation panel */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-white/15 bg-[var(--cobalt-dark)] md:hidden"
        >
          <ul className="mx-auto flex max-w-[1140px] flex-col px-5 py-3 sm:px-8">
            {portfolio.nav.map((item) => (
              <li key={item.href} className="border-b border-white/10 last:border-b-0">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base font-bold text-white transition-colors hover:text-[var(--tape)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <ScrollProgress />
    </header>
  );
}
