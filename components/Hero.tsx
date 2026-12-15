"use client";

import { motion } from "framer-motion";
import { AvatarCard } from "@/components/AvatarCard";
import { personalInfo } from "@/lib/data";

export function Hero({
  onOpenTerminal,
  onOpenPalette
}: {
  onOpenTerminal?: () => void;
  onOpenPalette?: () => void;
}) {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 sm:pt-32 pb-16"
      style={{
        background: "radial-gradient(ellipse at 80% 40%, #1e1b16 0%, #090a0b 55%)"
      }}
    >
      {/* Warm gold editorial halo */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[10%] top-[120px] h-[500px] w-[500px] rounded-full bg-[#b28b50]/15 blur-[120px]" />
        <div className="absolute left-[15%] top-[20%] h-[360px] w-[560px] rounded-full bg-accent/10 blur-[140px]" />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left Column */}
        <div className="pt-2">
          {/* Single Role Pill (no duplicate sound toggle here) */}
          <div className="mb-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface-2/80 px-3.5 py-1.5 font-mono text-[10.5px] tracking-[0.12em] text-accent shadow-sm backdrop-blur"
            >
              <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_14px_#c9a76d] animate-pulse shrink-0" />
              <span>{personalInfo.status}</span>
            </motion.div>
          </div>

          {/* Main V3 Editorial Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.05 }}
            className="text-5xl font-medium tracking-[-0.05em] text-ink sm:text-6xl lg:text-[5.25rem] leading-[1.03]"
          >
            Engineering
            <br />
            with <em className="v3-em">impact.</em>
          </motion.h1>

          {/* Short Impact-First Bio capped at ~60ch */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-7 max-w-[60ch] text-base leading-[1.8] text-muted"
          >
            Software engineer at Airtel Business building full-stack platforms and automation that
            people use every day. Shipped Quality360 (700+ monthly users) and Daksh (training
            visibility 0% to 100%). BTech IT Gold Medalist, 9.6 GPA.
          </motion.p>

          {/* 3 Hero Action Buttons on One Clean Row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-9 flex flex-nowrap items-center gap-2 sm:gap-3 overflow-x-auto pb-1"
          >
            <a
              href="#quality360"
              className="rounded-sm bg-accent px-3.5 sm:px-5 py-3 text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-[#111] transition-all hover:-translate-y-0.5 hover:bg-accent-2 shadow-lg active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
            >
              Explore my work ↗
            </a>
            <a
              href="#terminal"
              className="rounded-sm border border-[#615b50] bg-surface/80 px-3.5 sm:px-5 py-3 text-[11px] sm:text-xs font-medium tracking-wider uppercase text-ink transition-all hover:-translate-y-0.5 hover:border-accent flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Developer CLI</span>
              <span className="font-mono text-xs text-accent">&gt;_</span>
            </a>
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm border border-accent/40 bg-accent/10 px-3.5 sm:px-5 py-3 text-[11px] sm:text-xs font-mono uppercase tracking-wider text-accent-2 hover:bg-accent/20 hover:text-ink transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Résumé</span>
              <span>↗</span>
            </a>
          </motion.div>

          {/* Quick Keycaps Trigger + Editorial Location Footnote */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5 text-xs font-mono text-muted-2"
          >
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenPalette}
                className="flex items-center gap-1.5 hover:text-accent transition-colors cursor-pointer"
              >
                <kbd className="rounded border border-line bg-surface-2 px-1.5 py-0.5 text-[10px] text-accent">
                  ⌘K
                </kbd>
                <span>Command Palette</span>
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={onOpenTerminal}
                className="flex items-center gap-1.5 hover:text-accent transition-colors cursor-pointer"
              >
                <kbd className="rounded border border-line bg-surface-2 px-1.5 py-0.5 text-[10px] text-accent">
                  ~
                </kbd>
                <span>Developer CLI</span>
              </button>
            </div>
            <span className="text-[10px] tracking-[0.14em] uppercase text-muted-2">
              AIRTEL BUSINESS · GURUGRAM
            </span>
          </motion.div>
        </div>

        {/* Right Column: Interactive 4-Pose Avatar Cutout */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col items-center lg:items-end w-full"
        >
          <AvatarCard />
        </motion.div>
      </div>
    </section>
  );
}
