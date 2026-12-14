"use client";

import { useState, useEffect, useCallback } from "react";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { PageLoader } from "@/components/PageLoader";
import { ImpactStrip } from "@/components/ImpactStrip";
import { Quality360CaseStudy } from "@/components/Quality360CaseStudy";
import { OperationalTransformation } from "@/components/OperationalTransformation";
import { InProgressSection } from "@/components/InProgressSection";
import { Experience, SectionHead } from "@/components/Experience";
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
import {
  Skills,
  EducationAndAchievements,
  PublicationsSection,
  Contact,
  Footer
} from "@/components/Sections";

export default function Page() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const handleLoaderDone = useCallback(() => setLoading(false), []);

  // Global keyboard listeners for ~, ⌘K, ?
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      if (e.key === "`" || e.key === "~") {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "?") {
        e.preventDefault();
        setShortcutsOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      {/* Aesthetic fullscreen loader (V3 obsidian & gold theme) */}
      {loading && <PageLoader onDone={handleLoaderDone} />}

      <main className="relative min-h-screen bg-bg text-ink selection:bg-accent selection:text-[#111]">
        {/* Navigation */}
        <Nav
          onOpenTerminal={() => setTerminalOpen(true)}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        {/* Hero with V3 Editorial Typography + V2 Interactive 4-Pose Avatar Card */}
        <Hero
          onOpenTerminal={() => setTerminalOpen(true)}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        {/* Tech Stack Marquee */}
        <div className="mx-auto max-w-6xl px-6">
          <TechMarquee />
        </div>

        {/* 01 / Measured Impact Strip */}
        <ImpactStrip />

        {/* 02 / Quality360 Flagship Case Study + Screenshot Lightbox */}
        <Quality360CaseStudy />

        {/* 03 / Selected Engineering Bento Grid (All Project Screenshots & Lightbox) */}
        <section id="work" className="mx-auto max-w-6xl px-6 py-24 scroll-mt-20">
          <SectionHead
            num="03"
            eyebrow="SELECTED ENGINEERING"
            title="Built for the real world."
            subtitle="Production systems replacing multi-day spreadsheets, manual NOC follow-ups, and repetitive log analysis."
          />
          <div className="mt-12">
            <ProjectBento />
          </div>
        </section>

        {/* 04 / Operational Transformation */}
        <OperationalTransformation />

        {/* 05 / In Progress & Exploratory Work */}
        <InProgressSection />

        {/* 06 / Interactive Developer Terminal & Telemetry Stream */}
        <DeveloperCli onOpenModal={() => setTerminalOpen(true)} />

        {/* 07 / Live Visitors Counter & Guestbook Community */}
        <VisitorHub />

        {/* 08 / Work Experience Timeline */}
        <Experience />

        {/* 09 / Milestone Wall & LinkedIn Verified Highlights */}
        <HighlightsWall />

        {/* 10 / Currently Listening Music Section (All 4 Songs & Custom Visualizers) */}
        <MusicSection />

        {/* 11 / Off-Duty / Perspectives & Interests (All 3 Photos & Cards) */}
        <InterestsSection />

        {/* 12 / Skills Matrix */}
        <Skills />

        {/* Publications Section */}
        <PublicationsSection />

        {/* Education & Honors */}
        <EducationAndAchievements />

        {/* 13 / Inspiration Showcase */}
        <section id="inspiration" className="mx-auto max-w-6xl px-6 py-28 scroll-mt-20">
          <SectionHead
            num="13"
            eyebrow="PRINCIPLES & INSPIRATION"
            title="First-principles thinkers who shape my craft."
            subtitle="Engineering pioneers and systems architects whose discipline, minimalism, and originality guide how I architect systems."
          />
          <div className="mt-12">
            <InspirationShowcase />
          </div>
        </section>

        {/* 14 / Contact & Outreach */}
        <Contact />

        {/* Editorial Footer */}
        <Footer />

        {/* Floating CLI / Search quick access pill */}
        <div className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full border border-line bg-surface/90 p-1.5 shadow-2xl backdrop-blur-md">
          <button
            onClick={() => setPaletteOpen(true)}
            className="flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1.5 font-mono text-xs text-muted hover:text-accent transition-colors cursor-pointer"
            title="Search & Commands (⌘K)"
          >
            <span>⌘K</span>
          </button>
          <button
            onClick={() => setTerminalOpen(true)}
            className="flex items-center gap-1.5 rounded-full bg-accent/15 border border-accent/40 px-3 py-1.5 font-mono text-xs text-accent-2 hover:text-ink transition-colors cursor-pointer"
            title="Developer Terminal (~)"
          >
            <span>&gt;_ CLI</span>
          </button>
          <button
            onClick={() => setShortcutsOpen(true)}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-surface-2 text-muted hover:text-accent text-xs font-mono transition-colors cursor-pointer"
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
