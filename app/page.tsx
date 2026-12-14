"use client";

import { useState, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { PageLoader } from "@/components/PageLoader";

import { Experience, SectionHead } from "@/components/Experience";
import { ImpactStrip } from "@/components/ImpactStrip";
import { Quality360CaseStudy } from "@/components/Quality360CaseStudy";
import { InProgressSection } from "@/components/InProgressSection";
import { ProjectBento } from "@/components/ProjectBento";
import { DeveloperCli } from "@/components/DeveloperCli";
import { VisitorHub } from "@/components/VisitorHub";
import { HighlightsWall } from "@/components/HighlightsWall";
import { InspirationShowcase } from "@/components/InspirationShowcase";
import { InterestsSection } from "@/components/InterestsSection";
import { MusicSection } from "@/components/MusicSection";
import { TechMarquee } from "@/components/TechMarquee";
import { TerminalModal } from "@/components/TerminalModal";
import { CommandPalette } from "@/components/CommandPalette";
import { ShortcutsModal } from "@/components/ShortcutsModal";
import { Skills, EducationAndAchievements, PublicationsSection, Contact, Footer } from "@/components/Sections";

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

      {/* Measured Impact Strip (V3) */}
      <ImpactStrip />

      {/* Quality360 Flagship Case Study (V3) */}
      <Quality360CaseStudy />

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

      {/* In Progress / Exploratory Work (V3) */}
      <InProgressSection />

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
