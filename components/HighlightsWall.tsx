"use client";

import { motion } from "framer-motion";
import { recentHighlights, type HighlightItem } from "@/lib/data";

// 1. Radiant Award Trophy & Circuit Hologram (Execution Excellence Award)
function AwardTrophyVisualizer() {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-b from-[#2e1c05] to-[#120a00] overflow-hidden rounded-xl border border-amber-500/30">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.3)_0%,transparent_70%)]" />
      {/* Circuit grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(245,158,11,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(245,158,11,0.06)_1px,transparent_1px)] bg-[size:14px_14px]" />

      {/* Orbiting Laser Particle Rings */}
      <motion.div
        className="absolute h-32 w-32 rounded-full border border-amber-400/40 border-dashed"
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute h-24 w-24 rounded-full border border-yellow-300/30"
        animate={{ rotate: -360 }}
        transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
      />

      {/* Center Trophy Emblem */}
      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          animate={{ scale: [1, 1.08, 1], y: [0, -3, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-yellow-600 shadow-[0_0_30px_rgba(245,158,11,0.8)] border border-amber-300 text-3xl"
        >
          🏆
        </motion.div>
        <span className="mt-2 font-mono text-[10.5px] font-bold text-amber-300 tracking-wider">
          EXECUTION EXCELLENCE
        </span>
      </div>

      <div className="absolute top-2.5 left-2.5 z-20 flex items-center gap-1 rounded bg-black/60 px-2 py-0.5 font-mono text-[9px] text-amber-300 border border-amber-500/40 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
        <span>AIRTEL CORPORATE HONORS</span>
      </div>
    </div>
  );
}

// 2. Holographic Gold Medal & Academic Laurel Visualizer (Gold Medalist 9.6 GPA)
function GoldMedalVisualizer() {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-b from-[#241a02] to-[#0c0900] overflow-hidden rounded-xl border border-yellow-500/30">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.3)_0%,transparent_70%)]" />

      {/* Rotating Hexagonal Rays */}
      <motion.div
        className="absolute h-36 w-36 rounded-full border-2 border-yellow-400/20 border-dotted"
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      />

      {/* Center Medal Card */}
      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          animate={{ rotateY: [0, 180, 360] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-yellow-600 via-amber-400 to-yellow-300 shadow-[0_0_28px_rgba(234,179,8,0.75)] border-2 border-yellow-200"
        >
          <span className="font-mono text-sm font-extrabold text-neutral-950">
            9.6
          </span>
        </motion.div>
        <span className="mt-2 font-mono text-[10.5px] font-bold text-yellow-300 tracking-wider">
          1st RANK · B.TECH IT GOLD
        </span>
      </div>

      <div className="absolute top-2.5 left-2.5 z-20 flex items-center gap-1 rounded bg-black/60 px-2 py-0.5 font-mono text-[9px] text-yellow-300 border border-yellow-500/40 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-yellow-400 animate-pulse" />
        <span>GNDEC CONVOCATION · GPA 9.6</span>
      </div>
    </div>
  );
}

// 3. Acoustic Waveform & Boardroom Keynote Visualizer (Speaker at Airtel)
function SpeakerWaveformVisualizer() {
  const bars = [25, 48, 70, 95, 60, 85, 40, 90, 75, 50, 88, 65, 42, 80];
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-b from-[#1b082e] to-[#0a0212] overflow-hidden rounded-xl border border-purple-500/30 p-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.3)_0%,transparent_70%)]" />

      {/* Pulsing Acoustic Rings */}
      <motion.div
        className="absolute h-28 w-28 rounded-full border border-purple-500/30"
        animate={{ scale: [0.85, 1.25, 0.85], opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Soundwave Frequency Columns */}
      <div className="relative z-10 flex h-20 items-center justify-center gap-1.5 w-full max-w-[220px]">
        {bars.map((b, i) => (
          <motion.div
            key={i}
            className="w-1.5 rounded-full bg-gradient-to-t from-purple-600 via-purple-400 to-fuchsia-300 shadow-[0_0_8px_rgba(168,85,247,0.8)]"
            animate={{
              height: [`${b * 0.3}%`, `${b}%`, `${b * 0.4}%`]
            }}
            transition={{
              duration: 0.5 + (i % 4) * 0.1,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="absolute top-2.5 left-2.5 z-20 flex items-center gap-1 rounded bg-black/60 px-2 py-0.5 font-mono text-[9px] text-purple-300 border border-purple-500/40 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400 animate-pulse" />
        <span>BOARDROOM AT AIRTEL · KEYNOTE</span>
      </div>
    </div>
  );
}

// 4. Neural Network Synapse & AI Graph Visualizer (India AI Impact Summit)
function AiSummitVisualizer() {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-b from-[#021e26] to-[#010b0e] overflow-hidden rounded-xl border border-cyan-500/30 p-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.3)_0%,transparent_70%)]" />

      {/* SVG Neural Synapse Web */}
      <svg className="absolute inset-0 h-full w-full opacity-60">
        <line x1="20%" y1="30%" x2="50%" y2="50%" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="3,3" />
        <line x1="80%" y1="30%" x2="50%" y2="50%" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="3,3" />
        <line x1="20%" y1="70%" x2="50%" y2="50%" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="3,3" />
        <line x1="80%" y1="70%" x2="50%" y2="50%" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="3,3" />
      </svg>

      {/* Neural Core Node */}
      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          animate={{ scale: [1, 1.15, 1], boxShadow: ["0 0 15px rgba(6,182,212,0.6)", "0 0 30px rgba(6,182,212,0.9)", "0 0 15px rgba(6,182,212,0.6)"] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-950 border-2 border-cyan-400 text-cyan-300 font-mono text-xs font-bold"
        >
          AI-CORE
        </motion.div>
        <span className="mt-2 font-mono text-[10.5px] font-bold text-cyan-300 tracking-wider">
          GEMINI &amp; ENTERPRISE AI
        </span>
      </div>

      <div className="absolute top-2.5 left-2.5 z-20 flex items-center gap-1 rounded bg-black/60 px-2 py-0.5 font-mono text-[9px] text-cyan-300 border border-cyan-500/40 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
        <span>INDIA AI IMPACT SUMMIT</span>
      </div>
    </div>
  );
}

function HighlightCard({ item }: { item: HighlightItem }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-line glass p-6 transition-all duration-300 hover:border-line-soft hover:bg-surface-2/70"
    >
      <div>
        {/* Category Header */}
        <div className="flex items-center justify-between">
          <span
            className="rounded-md px-2.5 py-1 font-mono text-[10.5px] font-semibold"
            style={{
              background: `${item.accentColor}20`,
              color: item.accentColor,
              border: `1px solid ${item.accentColor}40`
            }}
          >
            {item.category}
          </span>
          <div className="flex items-center gap-2 font-mono text-xs text-muted-2">
            <span className="text-sky-400 font-bold">LinkedIn Verified ↗</span>
          </div>
        </div>

        {/* Generative Visualizer Stage (No generic images!) */}
        <div className="relative mt-4 mb-4 aspect-[16/9] w-full overflow-hidden rounded-xl shadow-lg">
          {item.visualizerType === "award-trophy" && <AwardTrophyVisualizer />}
          {item.visualizerType === "gold-medal" && <GoldMedalVisualizer />}
          {item.visualizerType === "speaker-waveform" && <SpeakerWaveformVisualizer />}
          {item.visualizerType === "ai-summit-matrix" && <AiSummitVisualizer />}
        </div>

        {/* Title */}
        <h3 className="mt-2 text-base sm:text-lg font-bold tracking-tight text-ink group-hover:text-white leading-snug">
          {item.title}
        </h3>

        {/* Summary */}
        <p className="mt-3 text-xs leading-relaxed text-muted">
          {item.summary}
        </p>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-line bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-muted-2"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Direct LinkedIn Post Action Link */}
      <div className="mt-6 pt-4 border-t border-line flex items-center justify-between">
        <span className="font-mono text-[11px] text-muted-2">
          {item.event}
        </span>

        <a
          href={item.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 border border-line px-3 py-1 font-mono text-xs font-semibold text-accent-2 transition-all hover:border-accent hover:bg-accent/20 hover:scale-105"
        >
          <span>View Post on LinkedIn</span>
          <span>↗</span>
        </a>
      </div>
    </motion.div>
  );
}

export function HighlightsWall() {
  return (
    <section id="highlights" className="mx-auto max-w-6xl px-6 py-28 scroll-mt-20">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.19em] text-accent">
            09 / Milestone Wall &amp; Key Highlights
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] text-ink sm:text-5xl">
            Recognition &amp; Key Milestones
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Highlights from the Execution Excellence Award at Airtel, academic convocation Gold Medal, executive technical speaker sessions, and national AI summits.
          </p>
        </div>

        <a
          href="https://linkedin.com/in/arshpreet8051"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-4 py-2 font-mono text-xs text-muted hover:text-ink transition-colors self-start md:self-auto"
        >
          <span>All LinkedIn Activity</span>
          <span className="text-accent-2">↗</span>
        </a>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
        {recentHighlights.map((hl) => (
          <HighlightCard key={hl.id} item={hl} />
        ))}
      </div>
    </section>
  );
}
