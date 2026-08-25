"use client";

import { useState, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { PageLoader } from "@/components/PageLoader";

// Dynamically imported heavy components — code-split & deferred
const Experience = dynamic(() => import("@/components/Experience").then(m => ({ default: m.Experience })), { ssr: false });
const SectionHead = dynamic(() => import("@/components/Experience").then(m => ({ default: m.SectionHead })), { ssr: false });
const ProjectBento = dynamic(() => import("@/components/ProjectBento").then(m => ({ default: m.ProjectBento })), { ssr: false });
const DeveloperCli = dynamic(() => import("@/components/DeveloperCli").then(m => ({ default: m.DeveloperCli })), { ssr: false });
const VisitorHub = dynamic(() => import("@/components/VisitorHub").then(m => ({ default: m.VisitorHub })), { ssr: false });
const HighlightsWall = dynamic(() => import("@/components/HighlightsWall").then(m => ({ default: m.HighlightsWall })), { ssr: false });
const InspirationShowcase = dynamic(() => import("@/components/InspirationShowcase").then(m => ({ default: m.InspirationShowcase })), { ssr: false });
const InterestsSection = dynamic(() => import("@/components/InterestsSection").then(m => ({ default: m.InterestsSection })), { ssr: false });
const MusicSection = dynamic(() => import("@/components/MusicSection").then(m => ({ default: m.MusicSection })), { ssr: false });
const TechMarquee = dynamic(() => import("@/components/TechMarquee").then(m => ({ default: m.TechMarquee })), { ssr: false });
const TerminalModal = dynamic(() => import("@/components/TerminalModal").then(m => ({ default: m.TerminalModal })), { ssr: false });
const CommandPalette = dynamic(() => import("@/components/CommandPalette").then(m => ({ default: m.CommandPalette })), { ssr: false });
const ShortcutsModal = dynamic(() => import("@/components/ShortcutsModal").then(m => ({ default: m.ShortcutsModal })), { ssr: false });
const Skills = dynamic(() => import("@/components/Sections").then(m => ({ default: m.Skills })), { ssr: false });
const EducationAndAchievements = dynamic(() => import("@/components/Sections").then(m => ({ default: m.EducationAndAchievements })), { ssr: false });
const PublicationsSection = dynamic(() => import("@/components/Sections").then(m => ({ default: m.PublicationsSection })), { ssr: false });
const Contact = dynamic(() => import("@/components/Sections").then(m => ({ default: m.Contact })), { ssr: false });
const Footer = dynamic(() => import("@/components/Sections").then(m => ({ default: m.Footer })), { ssr: false });

export default function Page() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const handleLoaderDone = useCallback(() => setLoading(false), []);

  // Global keyboard listeners for ~, ⌘K, ?
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input/textarea
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      // ~ or `
      if (e.key === "`" || e.key === "~") {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
      // ⌘K or Ctrl+K
      else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
      // ? (Shift + /)
      else if (e.key === "?") {
        e.preventDefault();
        setShortcutsOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      {/* Aesthetic fullscreen loader */}
      {loading && <PageLoader onDone={handleLoaderDone} />}

      <main className="relative min-h-screen bg-bg text-ink selection:bg-accent selection:text-white">
      {/* Navigation */}
      <Nav
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
      />



      {/* Hero with Transparent Cutout Avatar Card */}
      <Hero
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      {/* Tech Stack Marquee */}
      <div className="mx-auto max-w-6xl px-6">
        <TechMarquee />
      </div>

      {/* Selected Work Bento Grid */}
      <section id="work" className="mx-auto max-w-6xl px-6 py-28 scroll-mt-20">
        <SectionHead
          eyebrow="Selected Work"
          title="Built to eliminate manual operational friction."
          subtitle="Production systems replacing multi-day spreadsheets, manual NOC follow-ups, and repetitive log analysis."
        />
        <div className="mt-12">
          <ProjectBento />
        </div>
      </section>

      {/* In-Page Interactive Developer Terminal & Telemetry Stream */}
      <DeveloperCli onOpenModal={() => setTerminalOpen(true)} />

      {/* Live Visitors Counter & Guestbook Community */}
      <VisitorHub />

      {/* Work Experience Timeline */}
      <Experience />

      {/* Milestone Wall & LinkedIn Verified Highlights */}
      <HighlightsWall />

      {/* Currently Listening Music Section with Custom Visualizers */}
      <MusicSection />

      {/* Off-Duty / Perspectives & Interests */}
      <InterestsSection />

      {/* Skills Matrix */}
      <Skills />

      {/* Publications Section */}
      <PublicationsSection />

      {/* Education & Honors */}
      <EducationAndAchievements />

      {/* 3D Inspiration Showcase (Moved to last section before Contact) */}
      <section id="inspiration" className="mx-auto max-w-6xl px-6 py-28 scroll-mt-20">
        <SectionHead
          eyebrow="Inspiration"
          title="First-principles thinkers who shape my craft."
          subtitle="Engineering pioneers and systems architects whose discipline, minimalism, and originality guide how I architect systems."
        />
        <div className="mt-12">
          <InspirationShowcase />
        </div>
      </section>

      {/* Contact & Outreach */}
      <Contact />

      {/* Footer */}
      <Footer />

      {/* Floating CLI / Search quick access pill for mobile & desktop */}
      <div className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full border border-line bg-surface/90 p-1.5 shadow-2xl backdrop-blur-md">
        <button
          onClick={() => setPaletteOpen(true)}
          className="flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1.5 font-mono text-xs text-muted hover:text-white transition-colors cursor-pointer"
          title="Search & Commands (⌘K)"
        >
          <span>⌘K</span>
        </button>
        <button
          onClick={() => setTerminalOpen(true)}
          className="flex items-center gap-1.5 rounded-full bg-accent/20 border border-accent/40 px-3 py-1.5 font-mono text-xs text-accent-2 hover:text-white transition-colors cursor-pointer"
          title="Developer Terminal (~)"
        >
          <span>&gt;_ CLI</span>
        </button>
        <button
          onClick={() => setShortcutsOpen(true)}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-surface-2 text-muted hover:text-white text-xs font-mono transition-colors cursor-pointer"
          title="Shortcuts (?)"
        >
          ?
        </button>
      </div>

      {/* Developer CLI Terminal Modal */}
      <TerminalModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      {/* Command Palette Modal */}
      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      {/* Keyboard Shortcuts Cheat Sheet Modal */}
      <ShortcutsModal
        isOpen={shortcutsOpen}
        onClose={() => setShortcutsOpen(false)}
      />
    </main>
    </>
  );
}
