"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { inspirations } from "@/lib/data";

export function InspirationShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const active = inspirations[activeIdx];

  const handleCopy = (quote: string) => {
    navigator.clipboard.writeText(quote);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative w-full">
      {/* Top Thinker Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        {inspirations.map((item, idx) => {
          const isSelected = activeIdx === idx;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveIdx(idx);
                setCopied(false);
              }}
              className={`relative overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 cursor-pointer ${
                isSelected
                  ? "border-accent/80 bg-surface shadow-[0_0_25px_rgba(201,167,109,0.22)] scale-[1.02]"
                  : "border-line bg-surface/60 hover:border-accent/35 hover:bg-surface-2"
              }`}
            >
              {isSelected && (
                <div
                  className="pointer-events-none absolute inset-0 opacity-15"
                  style={{
                    background: `radial-gradient(circle at top left, ${item.accentColor}, transparent 70%)`
                  }}
                />
              )}

              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{item.avatarIcon}</span>
                <span
                  className="rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider"
                  style={{
                    background: `${item.accentColor}20`,
                    color: item.accentColor
                  }}
                >
                  {item.tag}
                </span>
              </div>

              <h4 className="font-bold text-sm text-white tracking-tight">{item.name}</h4>
              <p className="font-mono text-[11px] text-muted-2 truncate mt-0.5">{item.role}</p>
            </button>
          );
        })}
      </div>

      {/* Main Philosophy Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="relative overflow-hidden rounded-3xl border border-line glass p-6 sm:p-9 shadow-2xl"
        >
          {/* Ambient Glow */}
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-20 blur-3xl"
            style={{ background: active.accentColor }}
          />

          {/* Quote Block */}
          <div className="flex flex-col sm:flex-row items-start justify-between gap-4 border-b border-line pb-6">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs mb-2" style={{ color: active.accentColor }}>
                <span className="h-2 w-2 rounded-full" style={{ background: active.accentColor }} />
                <span>// Core Axiom</span>
              </div>
              <blockquote className="text-lg sm:text-2xl font-bold tracking-tight text-white leading-snug">
                &ldquo;{active.quote}&rdquo;
              </blockquote>
            </div>

            <button
              onClick={() => handleCopy(active.quote)}
              className="flex-shrink-0 inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface-2 px-3 py-1.5 font-mono text-xs text-muted hover:text-white hover:border-white/30 transition-all self-start cursor-pointer"
              title="Copy quote"
            >
              <span>{copied ? "✓ Copied" : "📋 Copy"}</span>
            </button>
          </div>

          {/* Practical Application in Engineering */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: How I Apply It in Airtel Automation (7 Cols) */}
            <div className="lg:col-span-7 space-y-3">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-accent-2 font-semibold">
                // Practical Application in Telecom Systems
              </span>
              <p className="text-sm leading-relaxed text-muted bg-surface-2/60 p-4 rounded-2xl border border-line-soft font-sans">
                {active.applicationAtAirtel}
              </p>
              <div className="flex items-center gap-2 text-xs font-mono text-muted-2 pt-1">
                <span>⚡ Impact Metric:</span>
                <span className="text-emerald-400 font-bold">Validated in Production</span>
              </div>
            </div>

            {/* Right: Architectural Principles Checklist (5 Cols) */}
            <div className="lg:col-span-5 space-y-3">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-muted-2">
                Core Architectural Pillars
              </span>
              <div className="space-y-2">
                {active.principles.map((principle, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 rounded-xl border border-line bg-surface p-3 text-xs text-ink"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold" style={{ background: `${active.accentColor}25`, color: active.accentColor }}>
                      ✓
                    </span>
                    <span className="font-medium">{principle}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
