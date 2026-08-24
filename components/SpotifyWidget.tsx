"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { mockTrack, type NowPlaying } from "@/lib/spotify";
import { toggleOpeningSound, subscribeOpeningSound } from "@/lib/audioManager";

export function SpotifyWidget() {
  const [track, setTrack] = useState<NowPlaying>(mockTrack);
  const [isPlaying, setIsPlaying] = useState(false);
  const glow = "168, 85, 247";

  useEffect(() => {
    const unsub = subscribeOpeningSound((playing) => {
      setIsPlaying(playing);
    });

    fetch("/api/spotify/now-playing")
      .then((r) => r.json())
      .then((data) => {
        if (data?.configured && data?.track) {
          setTrack(data.track);
        }
      })
      .catch(() => {});

    return () => unsub();
  }, []);

  function handleToggle() {
    toggleOpeningSound();
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative w-full max-w-sm rounded-2xl p-4 glass overflow-hidden shadow-xl"
      style={{ ["--glow" as any]: glow }}
    >
      {/* Dynamic color wash */}
      <div
        className="pointer-events-none absolute -inset-10 opacity-40 blur-3xl transition-colors duration-700"
        style={{
          background: `radial-gradient(circle at 30% 20%, rgba(${glow}, 0.55), transparent 60%)`
        }}
      />

      <div className="relative flex items-center gap-4">
        {/* Animated Cybernetic Icon Stamp */}
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-accent/40 bg-surface-2 flex items-center justify-center">
          <div className="flex h-7 items-end gap-[3px]">
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className="w-[3px] rounded-full"
                style={{
                  background: isPlaying ? "#a855f7" : "#64748b",
                  height: isPlaying ? `${Math.sin(i * 1.2) * 50 + 50}%` : "30%",
                  animation: isPlaying
                    ? `pulse ${0.5 + i * 0.15}s ease-in-out infinite alternate`
                    : "none"
                }}
              />
            ))}
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-ink">
            {isPlaying ? "Live Audio Stream" : "Audio Ambience"}
          </p>
          <p className="truncate text-xs text-muted font-mono">
            {isPlaying ? "Sound Active · Arshpreet" : "Click to Play Opening Track"}
          </p>

          {/* Equalizer Bar */}
          <div className="mt-2 flex h-3 items-end gap-[3px]">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <span
                key={i}
                className="w-[2.5px] rounded-full transition-all duration-300"
                style={{
                  background: isPlaying ? "#10b981" : "#475569",
                  height: isPlaying ? `${(i % 3 + 1) * 30}%` : "20%",
                  opacity: isPlaying ? 1 : 0.4
                }}
              />
            ))}
          </div>
        </div>

        {/* Play/Pause Button */}
        <button
          onClick={handleToggle}
          aria-label={isPlaying ? "Pause audio" : "Play audio"}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-bg shadow-md transition-transform hover:scale-105 active:scale-95"
        >
          {isPlaying ? (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
              <rect x="2" y="1" width="3.5" height="12" rx="1" />
              <rect x="8.5" y="1" width="3.5" height="12" rx="1" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" className="translate-x-0.5">
              <path d="M2 1.2v11.6c0 .9 1 1.5 1.8 1L13 8.9c.7-.5.7-1.5 0-2L3.8.2C3 -.3 2 .3 2 1.2z" />
            </svg>
          )}
        </button>
      </div>

      <p className="relative mt-3 text-[10px] font-mono uppercase tracking-wider text-muted-2 flex items-center justify-between">
        <span>{isPlaying ? "▶ Ambient Sound Active" : "🔈 Audio Muted"}</span>
        <span className="text-accent-2 font-semibold">Opening Track</span>
      </p>
    </motion.div>
  );
}
