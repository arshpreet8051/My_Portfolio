"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useTilt } from "@/components/ui/useTilt";


export interface AvatarPose {
  id: string;
  name: string;
  shortLabel: string;
  tag: string;
  src: string;
  glow: string;
  roleBadge: string;
  metricBadge: string;
  subtext: string;
}

export const avatarPoses: AvatarPose[] = [
  {
    id: "swagger",
    name: "Full-Stack & Platform",
    shortLabel: "Swagger",
    tag: "Airtel Business · Gurugram",
    src: "/avatar/swagger.webp",
    glow: "rgba(201, 167, 109, 0.38)", // warm V3 gold glow
    roleBadge: "Full-Stack & Platform",
    metricBadge: "Best L2 Speaker 🏆",
    subtext: "Software Engineer · Full-Stack & Platform @ Airtel Business"
  },
  {
    id: "standing",
    name: "Engineer Stance",
    shortLabel: "Engineer",
    tag: "Airtel Business · Gurugram",
    src: "/avatar/standing.webp",
    glow: "rgba(16, 185, 129, 0.45)", // emerald glow
    roleBadge: "Full-Stack & Platform",
    metricBadge: "−10 min / SR",
    subtext: "Spearheading live NOC telemetry & subsea outage dashboards"
  },
  {
    id: "sitting",
    name: "Deep Focus",
    shortLabel: "Focus",
    tag: "Airtel Business · Gurugram",
    src: "/avatar/sitting_pose.webp",
    glow: "rgba(56, 189, 248, 0.45)", // sky glow
    roleBadge: "Python & AIBridge",
    metricBadge: "3s Log Audit ⚡",
    subtext: "Engineering high-throughput log parsers & Gemini AIBridge workflows"
  },
  {
    id: "jump",
    name: "Breakthrough",
    shortLabel: "Academic Gold",
    tag: "BTech IT Gold Medalist",
    src: "/avatar/jump_pose.webp",
    glow: "rgba(245, 158, 11, 0.45)", // gold/amber glow
    roleBadge: "1st Rank (9.6 GPA)",
    metricBadge: "500+ LeetCode 🎯",
    subtext: "Graduated with highest marks & SCI-indexed Springer publication"
  }
];

export function AvatarCard({
  onPoseChange
}: {
  onPoseChange?: (pose: AvatarPose) => void;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activePose = avatarPoses[activeIdx];
  const { ref, onMouseMove, onMouseLeave } = useTilt(12);

  const handleSelect = (idx: number) => {
    setActiveIdx(idx);
    onPoseChange?.(avatarPoses[idx]);
  };

  const handleCycle = () => {
    const nextIdx = (activeIdx + 1) % avatarPoses.length;
    setActiveIdx(nextIdx);
    onPoseChange?.(avatarPoses[nextIdx]);
  };

  return (
    <div className="relative w-full max-w-sm sm:max-w-md mx-auto flex flex-col items-center select-none">
      {/* Dynamic Ambient Atmospheric Backlight behind the transparent cutout */}
      <motion.div
        animate={{
          backgroundColor: activePose.glow,
          scale: [1, 1.08, 1]
        }}
        transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[340px] w-[340px] rounded-full blur-[100px] opacity-75 -z-10"
      />

      {/* Floating Status Tag (Top Borderless Pill) */}
      <motion.div
        key={activePose.tag}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-2 inline-flex items-center gap-2 rounded-full border border-line bg-surface-2/90 px-3.5 py-1 font-mono text-[11px] text-accent-2 backdrop-blur-md shadow-lg"
      >
        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="text-white font-semibold">{activePose.tag}</span>
        <span>·</span>
        <span className="text-muted-2">Arshpreet Singh</span>
      </motion.div>

      {/* Tilt Stage without bounding card borders */}
      <div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        onClick={handleCycle}
        title="Click to cycle avatar pose!"
        className="group/stage relative h-[380px] sm:h-[430px] w-full flex items-end justify-center cursor-pointer will-change-transform"
      >
        {/* V3 Arched Portrait Frame Backdrop */}
        <div
          className="pointer-events-none absolute inset-x-6 top-12 bottom-4 rounded-t-full rounded-b-[12%] border border-accent/35 -z-0"
          style={{
            background: "radial-gradient(ellipse at center, rgba(184, 153, 97, 0.16), transparent 68%)"
          }}
        />

        {/* Floating Accent Badges (Left & Right of the character) */}
        <motion.div
          key={`role-${activePose.id}`}
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="absolute left-0 top-1/4 z-20 rounded-2xl border border-line bg-surface/90 px-3.5 py-2 backdrop-blur-xl shadow-xl hover:scale-105 transition-transform"
        >
          <span className="font-mono text-[9.5px] text-muted-2 block uppercase tracking-wider">
            FOCUS
          </span>
          <span className="font-mono text-xs font-bold text-white">
            {activePose.roleBadge}
          </span>
        </motion.div>

        <motion.div
          key={`metric-${activePose.id}`}
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="absolute right-0 top-1/3 z-20 rounded-2xl border border-accent/40 bg-surface/90 px-3.5 py-2 backdrop-blur-xl shadow-xl text-right hover:scale-105 transition-transform"
        >
          <span className="font-mono text-[9.5px] text-muted-2 block uppercase tracking-wider">
            IMPACT
          </span>
          <span className="font-mono text-xs font-bold text-accent-2">
            {activePose.metricBadge}
          </span>
        </motion.div>

        {/* The Pure Borderless Cutout Avatar Character */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePose.id}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -15 }}
            transition={{ type: "spring", stiffness: 240, damping: 20 }}
            className="relative z-10 h-full w-full flex items-end justify-center pb-2"
          >
            <Image
              src={activePose.src}
              alt={`Arshpreet Singh - ${activePose.name}`}
              fill
              priority
              className="object-contain filter drop-shadow-[0_25px_35px_rgba(0,0,0,0.85)] transition-transform duration-300 group-hover/stage:scale-105"
            />
          </motion.div>
        </AnimatePresence>

        {/* Natural Elliptical Floor Contact Shadow */}
        <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-48 sm:w-56 h-7 rounded-[100%] bg-black/80 blur-md z-0" />

        {/* Hover Hint Pill */}
        <div className="pointer-events-none absolute bottom-1 right-2 z-20 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-mono text-muted backdrop-blur-md border border-white/10 opacity-0 transition-opacity group-hover/stage:opacity-100">
          Click pose ⚡
        </div>
      </div>

      {/* Subtext description */}
      <p className="mt-1 text-center font-mono text-xs text-muted">
        &ldquo;{activePose.subtext}&rdquo;
      </p>

      {/* Single-Row Pose Switcher Chips (no orphaned wrap) */}
      <div className="mt-3 flex w-full items-center justify-start sm:justify-center gap-1.5 overflow-x-auto whitespace-nowrap pb-1">
        {avatarPoses.map((pose, idx) => (
          <button
            type="button"
            key={pose.id}
            onClick={() => handleSelect(idx)}
            className={`rounded-full px-2.5 sm:px-3 py-1 font-mono text-[10.5px] sm:text-[11px] transition-all shrink-0 whitespace-nowrap cursor-pointer ${
              activeIdx === idx
                ? "border border-accent bg-accent/20 text-ink font-semibold shadow-[0_0_16px_rgba(201,167,109,0.3)]"
                : "border border-line bg-surface-2 text-muted-2 hover:border-line-soft hover:text-muted"
            }`}
          >
            {pose.shortLabel}
          </button>
        ))}
      </div>
    </div>
  );
}
