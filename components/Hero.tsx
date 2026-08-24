"use client";

import { motion } from "framer-motion";
import { AvatarCard } from "@/components/AvatarCard";
import { SoundToggle } from "@/components/SoundToggle";
import { personalInfo } from "@/lib/data";

export function Hero({
  onOpenTerminal,
  onOpenPalette
}: {
  onOpenTerminal?: () => void;
  onOpenPalette?: () => void;
}) {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-16">
      {/* Soft mesh backdrop glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-accent/15 blur-[140px]" />
        <div className="absolute right-[10%] top-[40%] h-[400px] w-[500px] rounded-full bg-accent-2/10 blur-[120px]" />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left Column: Headlines & Call to Actions */}
        <div className="pt-2">
          {/* Status Badge & Sound Toggle Button */}
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2/70 px-3.5 py-1.5 font-mono text-[11px] text-muted shadow-sm backdrop-blur"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{personalInfo.status}</span>
            </motion.div>

            {/* Ambient Sound Toggle Button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <SoundToggle />
            </motion.div>
          </div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="text-4xl font-bold tracking-tight text-gradient sm:text-5xl lg:text-6xl leading-[1.1]"
          >
            Systems that ship,
            <br />
            <span className="accent-gradient-text">not just demo well.</span>
          </motion.h1>

          {/* Subtitle Bio */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted"
          >
            {personalInfo.heroSubtitle}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-bg transition-transform hover:scale-105 shadow-lg active:scale-95 cursor-pointer"
            >
              Explore Selected Work
            </a>
            <a
              href="#terminal"
              className="rounded-full border border-line bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-white/40 flex items-center gap-2 cursor-pointer"
            >
              <span>Developer CLI</span>
              <span className="font-mono text-xs text-accent-2">&gt;_</span>
            </a>
            <a
              href="#visitors"
              className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 font-mono text-xs text-emerald-300 hover:border-emerald-500/50 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Live Visitors Hub</span>
            </a>
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-accent/40 bg-accent/15 px-4 py-3 font-mono text-xs text-accent-2 hover:bg-accent/25 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span>Official Resume PDF</span>
              <span>📄 ↗</span>
            </a>
          </motion.div>

          {/* Quick Keycaps Trigger */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-8 flex flex-wrap items-center gap-4 text-xs font-mono text-muted-2"
          >
            <button
              onClick={onOpenPalette}
              className="flex items-center gap-1.5 hover:text-ink transition-colors cursor-pointer"
            >
              <kbd className="rounded border border-line bg-surface-2 px-1.5 py-0.5 text-[10px] text-muted">
                ⌘K
              </kbd>
              <span>Command Palette</span>
            </button>
            <span>·</span>
            <button
              onClick={onOpenTerminal}
              className="flex items-center gap-1.5 hover:text-ink transition-colors cursor-pointer"
            >
              <kbd className="rounded border border-line bg-surface-2 px-1.5 py-0.5 text-[10px] text-muted">
                ~
              </kbd>
              <span>Developer CLI</span>
            </button>
          </motion.div>
        </div>

        {/* Right Column: Pure Borderless Avatar Pose */}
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
