"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "#analyze", label: "Analyze" },
  { href: "#results", label: "Results" },
  { href: "#library", label: "Library" },
];

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.04] bg-void/70 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 font-[family-name:var(--font-syne)] text-[15px] font-semibold tracking-tight text-white"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-violet-500/25 bg-violet-500/10">
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 text-violet-300"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden
            >
              <path d="M4 14v4M8 10v8M12 6v12M16 10v8M20 14v4" strokeLinecap="round" />
            </svg>
          </span>
          QueMind
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] text-mist transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            className="rounded-lg px-3 py-1.5 text-[13px] text-mist transition-colors hover:text-white"
          >
            Log in
          </button>
          <button
            type="button"
            className="rounded-lg border border-violet-500/30 bg-violet-600/20 px-4 py-1.5 text-[13px] font-medium text-violet-100 transition-colors hover:border-violet-400/40 hover:bg-violet-600/30"
          >
            Open studio
          </button>
        </div>

        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="h-4 w-4 text-mist" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8h16M4 16h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-white/[0.04] px-6 py-3 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-2 text-sm text-mist hover:text-white"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
