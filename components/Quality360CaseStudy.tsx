"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHead } from "@/components/Experience";

const qualityModules = [
  "FO & Service Desk audits",
  "SR sampling & distribution",
  "JKQ assessments",
  "DIP checks",
  "Calibration",
  "Disputes & re-audits",
  "Leadership dashboards",
  "Productivity & KPI reporting"
];

export function Quality360CaseStudy() {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  return (
    <section id="quality360" className="mx-auto max-w-6xl px-6 py-24 scroll-mt-20">
      <SectionHead
        num="02"
        eyebrow="FLAGSHIP PROJECT"
        title="One platform. A new way of working."
        subtitle="Quality360 — an in-house quality and operations governance platform built for GSMC workflows."
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="mt-10 grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-2xl border border-line glass"
      >
        {/* Left Narrative & Module Matrix */}
        <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between bg-gradient-to-br from-surface-2/80 to-bg/90">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d9b87c]">
              Featured Case Study · GSMC
            </span>
            <h3 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight text-ink">
              Quality<span className="text-[#d9b87c]">360</span>
            </h3>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted">
              From spreadsheet-driven audits and disconnected reporting to a unified platform for
              quality governance, assessments, sampling, disputes, and leadership visibility.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
              {qualityModules.map((mod) => (
                <div key={mod} className="flex items-center gap-2 text-xs text-ink/85">
                  <span className="text-[#d9b87c] font-mono">↗</span>
                  <span>{mod}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-line flex flex-wrap items-baseline justify-between gap-4">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-3xl sm:text-4xl font-medium text-[#d9b87c]">
                700+
              </span>
              <span className="text-xs font-mono uppercase tracking-wider text-muted">
                active users
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live platform · growing adoption
            </span>
          </div>
        </div>

        {/* Right Interactive Screenshot Preview */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Expand Quality360 screenshot"
          className="lg:col-span-6 group relative flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-line bg-surface/60 p-5 sm:p-7 text-left cursor-pointer transition-colors hover:bg-surface-2/80"
        >
          <div className="w-full overflow-hidden rounded-xl border border-line-soft bg-bg/90">
            <div className="flex items-center justify-between border-b border-line bg-surface px-3.5 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-500/70" />
                <span className="h-2 w-2 rounded-full bg-amber-500/70" />
                <span className="h-2 w-2 rounded-full bg-emerald-500/70" />
              </div>
              <span className="font-mono text-[10px] text-muted-2">
                quality360 / platform preview
              </span>
              <span className="font-mono text-[10px] text-[#d9b87c] opacity-80 group-hover:opacity-100 transition-opacity">
                ⤢ Expand
              </span>
            </div>

            <div className="relative aspect-[16/10] w-full p-3 flex items-center justify-center bg-gradient-to-b from-surface-2 to-bg overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/projects/quality360.png"
                alt="Quality360 interface preview"
                className="max-h-full max-w-full object-contain rounded-md shadow-xl transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between font-mono text-[11px] tracking-wider text-[#d9b87c]">
            <span>VIEW FULLSCREEN SCREENSHOT ↗</span>
            <span className="text-muted-2">CLICK TO INSPECT</span>
          </div>
        </button>
      </motion.div>

      {/* Fullscreen Screenshot Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Quality360 full preview"
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-8 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl rounded-2xl border border-[#d9b87c]/30 bg-surface p-4 sm:p-6 shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#d9b87c]">
                    Flagship Case Study
                  </span>
                  <h4 className="text-lg font-semibold text-ink">
                    Quality360 — SR Governance Portal
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  className="rounded-lg border border-line bg-surface-2 px-3 py-1.5 font-mono text-xs text-[#d9b87c] hover:border-[#d9b87c]/50 transition-colors cursor-pointer"
                >
                  CLOSE ✕
                </button>
              </div>
              <div className="relative flex max-h-[75vh] items-center justify-center overflow-hidden rounded-xl bg-bg p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/projects/quality360.png"
                  alt="Quality360 full interface preview"
                  className="max-h-[72vh] w-auto object-contain rounded-lg"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
