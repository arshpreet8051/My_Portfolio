"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { interests, type InterestItem } from "@/lib/data";

function InterestCard({ item }: { item: InterestItem }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-line glass p-6 sm:p-7 transition-all duration-300 hover:border-line-soft hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
    >
      {/* Cinematic ambient glow */}
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
        style={{ background: `radial-gradient(circle, ${item.accentColor}, transparent)` }}
      />

      <div>
        {/* Category Header */}
        <div className="flex items-center justify-between">
          <span
            className="font-mono text-[11px] uppercase tracking-wider font-semibold"
            style={{ color: item.accentColor }}
          >
            // {item.category}
          </span>
          <span className="h-2 w-2 rounded-full" style={{ background: item.accentColor }} />
        </div>

        {/*
          Image Frame: portrait-native aspect ratio (3:4).
          All 3 images (challenger, reacher, sidhu) are portrait/tall photos.
          object-contain ensures the full image is shown without any zoom/crop.
          The subtle dark bg fills the letterbox area cleanly.
        */}
        <div
          className="relative mt-5 mb-5 w-full overflow-hidden rounded-xl border border-line-soft bg-[#0a0a10]"
          style={{ aspectRatio: "3 / 4" }}
        >
          {!imgError ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.assetPath}
              alt={item.title}
              onError={() => setImgError(true)}
              className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center overflow-hidden">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  background: `radial-gradient(circle at center, ${item.accentColor} 0%, transparent 70%)`
                }}
              />
              <div className="relative z-10">
                <span className="text-4xl block mb-3">
                  {item.id === "challenger" ? "🏎️" : item.id === "reacher" ? "🎯" : "🎵"}
                </span>
                <span className="font-mono text-xs font-semibold text-ink">{item.title}</span>
              </div>
            </div>
          )}
          {/* Subtle bottom fade to blend into card */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/50 via-transparent to-transparent" />
        </div>

        {/* Title & Subtitle */}
        <h3 className="text-xl font-bold tracking-tight text-ink group-hover:text-white">
          {item.title}
        </h3>
        <p className="mt-1 font-mono text-xs text-muted-2">{item.subtitle}</p>

        {/* Quote */}
        <blockquote className="mt-4 border-l-2 border-line pl-3 text-xs italic text-muted leading-relaxed">
          &ldquo;{item.quote}&rdquo;
        </blockquote>

        {/* Description */}
        <p className="mt-3 text-xs leading-relaxed text-muted">{item.description}</p>
      </div>

      {/* Tags */}
      <div className="mt-6 flex flex-wrap gap-1.5 pt-4 border-t border-line">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-lg border border-line bg-surface-2 px-2.5 py-1 font-mono text-[10.5px] text-muted-2 transition-colors group-hover:text-muted"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export function InterestsSection() {
  return (
    <section id="interests" className="mx-auto max-w-6xl px-6 py-28 scroll-mt-20">
      <div>
        <p className="font-mono text-[10.5px] uppercase tracking-[0.19em] text-accent">
          11 / Off-Duty &amp; Perspectives
        </p>
        <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] text-ink sm:text-5xl">
          What shapes the mindset outside the terminal.
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          From unapologetic raw mechanical character and V8 presence to laser-sharp investigative deduction and the authentic voice that defined a generation.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {interests.map((item) => (
          <InterestCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
