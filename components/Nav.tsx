"use client";

import { useEffect, useRef, useState } from "react";
import { SoundToggle } from "@/components/SoundToggle";

const primaryLinks = [
  { href: "#impact", label: "Impact" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "About" },
  { href: "#highlights", label: "Highlights" }
];

const moreLinks = [
  { href: "#quality360", label: "Quality360 Case Study" },
  { href: "#visitors", label: "Visitors & Guestbook" },
  { href: "#music", label: "Music & Visualizers" },
  { href: "#interests", label: "Off-Duty & Perspectives" },
  { href: "#skills", label: "Tech Stack" },
  { href: "#inspiration", label: "Inspiration" }
];

export function Nav({
  onOpenTerminal,
  onOpenPalette
}: {
  onOpenTerminal?: () => void;
  onOpenPalette?: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);

    const onClickOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMoreOpen(false);
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("mousedown", onClickOutside);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousedown", onClickOutside);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "border-b border-line bg-bg/92 backdrop-blur-xl"
          : "border-b border-line/60 bg-bg/65 backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 py-3.5">
        {/* Brand */}
        <a
          href="#top"
          className="font-sans text-sm font-extrabold tracking-[0.06em] text-ink flex items-center whitespace-nowrap shrink-0"
        >
          <span>ARSH</span>
          <span className="text-accent px-1">/</span>
          <span>SINGH</span>
          <span className="text-accent">.</span>
        </a>

        {/* Desktop Links (>= 1100px only) */}
        <div className="hidden min-[1100px]:flex items-center gap-7 whitespace-nowrap shrink-0">
          {primaryLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs font-mono text-muted transition-colors hover:text-accent whitespace-nowrap shrink-0"
            >
              {l.label}
            </a>
          ))}

          {/* More Dropdown */}
          <div ref={moreRef} className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((o) => !o)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className="flex items-center gap-1 text-xs font-mono text-muted transition-colors hover:text-accent whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>More</span>
              <span className={`text-[10px] transition-transform ${moreOpen ? "rotate-180" : ""}`}>
                ▾
              </span>
            </button>

            {moreOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-3 w-56 rounded-xl border border-line bg-surface/95 p-1.5 shadow-2xl backdrop-blur-xl"
              >
                {moreLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    onClick={() => setMoreOpen(false)}
                    className="block rounded-lg px-3 py-2 font-mono text-xs text-muted hover:bg-surface-2 hover:text-accent transition-colors whitespace-nowrap"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Single Icon-Only Sound Toggle */}
          <SoundToggle iconOnly />

          {/* Desktop Quick Actions (>= 1100px) */}
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open Command Palette"
            title="Command Palette (⌘K)"
            className="hidden min-[1100px]:inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-3 py-1.5 font-mono text-xs text-muted hover:border-accent/40 hover:text-ink transition-all cursor-pointer whitespace-nowrap shrink-0"
          >
            <kbd className="text-[11px] text-accent font-semibold">⌘K</kbd>
          </button>

          <button
            type="button"
            onClick={onOpenTerminal}
            aria-label="Open CLI Terminal"
            title="Open CLI Terminal (~)"
            className="hidden min-[1100px]:inline-flex items-center gap-1 rounded-full border border-line bg-surface-2 px-3 py-1.5 font-mono text-xs text-muted hover:border-accent/40 hover:text-accent transition-all cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>&gt;_</span>
            <span className="text-[11px]">CLI</span>
          </button>

          <a
            href="#contact"
            className="rounded-full bg-accent px-3.5 sm:px-4 py-1.5 text-xs font-semibold text-[#111] transition-transform hover:scale-105 hover:bg-accent-2 shadow-md whitespace-nowrap shrink-0"
          >
            Contact
          </a>

          {/* Hamburger Menu Toggle (< 1100px) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="flex min-[1100px]:hidden h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-2 text-ink hover:border-accent/50 transition-colors cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* Collapsible Menu (< 1100px) */}
      {mobileMenuOpen && (
        <div className="border-t border-line bg-bg/98 backdrop-blur-xl px-6 py-5 min-[1100px]:hidden">
          <div className="grid grid-cols-2 gap-2 font-mono text-xs">
            {[...primaryLinks, ...moreLinks.slice(0, 4)].map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg border border-line/60 bg-surface-2/60 px-3 py-2 text-muted hover:border-accent/40 hover:text-accent transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-line flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPalette?.();
              }}
              className="flex-1 rounded-lg border border-line bg-surface-2 px-3 py-2 font-mono text-xs text-ink hover:border-accent/40 transition-colors cursor-pointer"
            >
              ⌘K Search
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTerminal?.();
              }}
              className="flex-1 rounded-lg border border-accent/40 bg-accent/15 px-3 py-2 font-mono text-xs text-accent hover:bg-accent/25 transition-colors cursor-pointer"
            >
              &gt;_ Developer CLI
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
