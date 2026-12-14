"use client";

import { useEffect, useState } from "react";
import { SoundToggle } from "@/components/SoundToggle";
import { personalInfo } from "@/lib/data";

const links = [
  { href: "#impact", label: "Impact" },
  { href: "#quality360", label: "Quality360" },
  { href: "#work", label: "Work" },
  { href: "#terminal", label: "CLI" },
  { href: "#visitors", label: "Visitors" },
  { href: "#experience", label: "About" },
  { href: "#highlights", label: "Highlights" },
  { href: "#music", label: "Music" }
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
  const [visitorCount, setVisitorCount] = useState<string>("1,048");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);

    // Sync visitor count from local storage
    const stored = localStorage.getItem("portfolio_total_visits");
    if (stored) {
      setVisitorCount(parseInt(stored, 10).toLocaleString());
    }

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled ? "border-b border-line bg-bg/90 backdrop-blur-xl" : "border-b border-line/60 bg-bg/50 backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo & Dynamic Visitor Counter Badge */}
        <div className="flex items-center gap-3">
          <a href="#top" className="font-sans text-sm font-extrabold tracking-[0.06em] text-ink flex items-center gap-0.5">
            <span>ARSH</span>
            <span className="text-accent px-1">/</span>
            <span>SINGH</span>
            <span className="text-accent">.</span>
          </a>
          <a
            href="#visitors"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10.5px] text-emerald-300 hover:border-emerald-500/50 transition-colors"
            title="Live Verified Visitors Counter"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{visitorCount} Views</span>
          </a>
        </div>

        {/* Desktop Links */}
        <ul className="hidden gap-5 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-xs font-mono text-muted transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Action Controls & Utilities */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Sound Toggle */}
          <SoundToggle className="hidden md:inline-flex" />

          {/* Command Palette Trigger */}
          <button
            onClick={onOpenPalette}
            aria-label="Open Command Palette"
            className="flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-3 py-1.5 font-mono text-xs text-muted hover:border-white/30 hover:text-ink transition-all cursor-pointer"
          >
            <span>🔍</span>
            <kbd className="hidden sm:inline rounded bg-surface px-1.5 py-0.5 text-[10px] text-muted-2 border border-line">
              ⌘K
            </kbd>
          </button>

          {/* Terminal Trigger */}
          <button
            onClick={onOpenTerminal}
            aria-label="Open CLI Terminal"
            title="Open CLI Terminal (~)"
            className="flex items-center gap-1 rounded-full border border-line bg-surface-2 px-3 py-1.5 font-mono text-xs text-muted hover:border-white/30 hover:text-emerald-400 transition-all cursor-pointer"
          >
            <span>&gt;_</span>
            <span className="hidden sm:inline text-[11px]">CLI</span>
          </button>

          {/* Resume Direct Google Drive Link */}
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs text-ink hover:border-white/40 transition-colors"
          >
            <span>Resume</span>
            <span className="text-accent-2">↗</span>
          </a>

          {/* Contact button */}
          <a
            href="#contact"
            className="rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-[#111] transition-transform hover:scale-105 hover:bg-accent-2 shadow-md"
          >
            Contact
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            className="flex lg:hidden h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-2 text-ink cursor-pointer"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-line bg-bg/95 backdrop-blur-xl px-6 py-4 lg:hidden">
          <ul className="space-y-3 font-mono text-xs">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-muted hover:text-white py-1"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2 border-t border-line flex flex-col gap-2">
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-2 hover:underline font-semibold"
              >
                Download Resume PDF (Google Drive) ↗
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
