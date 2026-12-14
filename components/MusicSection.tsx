"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { musicTracks, type MusicTrack } from "@/lib/data";
import { setCurrentTrackAudio } from "@/lib/audioManager";

// 1. Neon Spectrum Visualizer for "Knock Knock" (Jxggi)
function NeonSpectrumVisualizer({ isPlaying }: { isPlaying: boolean }) {
  const bars = [18, 42, 65, 88, 52, 95, 78, 60, 92, 45, 70, 85, 30, 68, 55, 90];
  return (
    <div className="relative flex h-full w-full items-end justify-between gap-1 p-4 bg-gradient-to-b from-[#180a29] to-[#0b0514] overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.35)_0%,transparent_70%)]" />
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:14px_14px]" />

      {bars.map((baseHeight, idx) => (
        <div key={idx} className="relative z-10 flex flex-1 flex-col items-center justify-end h-full">
          {/* Peak Indicator Dot */}
          <span
            className="mb-1 h-1 w-full rounded-full bg-purple-300 transition-all duration-150"
            style={{
              opacity: isPlaying ? 0.9 : 0.3,
              transform: isPlaying ? `translateY(-${(idx % 4) * 3}px)` : "none"
            }}
          />
          {/* Animated Frequency Bar */}
          <motion.div
            className="w-full rounded-t-sm bg-gradient-to-t from-purple-700 via-purple-500 to-fuchsia-400 shadow-[0_0_12px_rgba(192,132,252,0.6)]"
            animate={{
              height: isPlaying ? [`${baseHeight * 0.4}%`, `${baseHeight}%`, `${baseHeight * 0.6}%`, `${baseHeight * 0.9}%`] : "18%"
            }}
            transition={{
              duration: 0.4 + (idx % 5) * 0.08,
              repeat: isPlaying ? Infinity : 0,
              repeatType: "reverse",
              ease: "easeInOut",
              delay: (idx * 0.03) % 0.2
            }}
          />
        </div>
      ))}

      {/* Track Aesthetic Badge */}
      <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 rounded-md border border-purple-500/40 bg-black/60 px-2 py-0.5 font-mono text-[9px] text-purple-300 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400 animate-ping" />
        <span>NEON SPECTRUM · 140 BPM</span>
      </div>
    </div>
  );
}

// 2. Radar Oscilloscope Visualizer for "Eyes on Me" (Sidhu Moosewala)
function RadarOscilloscopeVisualizer({ isPlaying }: { isPlaying: boolean }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-b from-[#260808] to-[#0d0202] overflow-hidden">
      {/* Crimson Ambient Aura */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.35)_0%,transparent_70%)]" />
      
      {/* Concentric Radar Sonar Rings */}
      <div className="relative flex h-40 w-40 items-center justify-center">
        {[1, 2, 3, 4].map((ring) => (
          <motion.div
            key={ring}
            className="absolute rounded-full border border-red-500/30"
            style={{
              width: `${ring * 24}%`,
              height: `${ring * 24}%`
            }}
            animate={{
              scale: isPlaying ? [1, 1.08, 1] : 1,
              borderColor: isPlaying ? ["rgba(239,68,68,0.3)", "rgba(239,68,68,0.7)", "rgba(239,68,68,0.3)"] : "rgba(239,68,68,0.2)"
            }}
            transition={{
              duration: 1.2,
              repeat: isPlaying ? Infinity : 0,
              delay: ring * 0.15
            }}
          />
        ))}

        {/* Crosshair Lines */}
        <div className="absolute h-full w-[1px] bg-red-500/20" />
        <div className="absolute h-[1px] w-full bg-red-500/20" />

        {/* Rotating Sonar Radar Beam */}
        <motion.div
          className="absolute h-full w-full rounded-full origin-center"
          style={{
            background: "conic-gradient(from 0deg, transparent 0deg, transparent 300deg, rgba(239,68,68,0.4) 360deg)"
          }}
          animate={{ rotate: 360 }}
          transition={{
            duration: isPlaying ? 2.5 : 8,
            repeat: Infinity,
            ease: "linear"
          }}
        />

        {/* Core Amplitude Pulse */}
        <motion.div
          className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-red-600 shadow-[0_0_20px_rgba(239,68,68,0.8)]"
          animate={{
            scale: isPlaying ? [0.9, 1.25, 0.95] : 1
          }}
          transition={{
            duration: 0.6,
            repeat: isPlaying ? Infinity : 0,
            ease: "easeInOut"
          }}
        >
          <span className="font-mono text-[10px] font-bold text-white">99%</span>
        </motion.div>
      </div>

      {/* Dynamic Soundwave Spine */}
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-center gap-1">
        {[20, 45, 80, 55, 90, 60, 40, 75, 95, 65, 30].map((h, i) => (
          <motion.span
            key={i}
            className="w-1 rounded-full bg-red-500"
            animate={{
              height: isPlaying ? [`${h * 0.3}px`, `${h * 0.6}px`, `${h * 0.2}px`] : "4px"
            }}
            transition={{
              duration: 0.35 + (i % 3) * 0.1,
              repeat: isPlaying ? Infinity : 0,
              repeatType: "reverse"
            }}
          />
        ))}
      </div>

      <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 rounded-md border border-red-500/40 bg-black/60 px-2 py-0.5 font-mono text-[9px] text-red-300 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping" />
        <span>RADAR OSCILLOSCOPE · SIDHU</span>
      </div>
    </div>
  );
}

// 3. Cyber Matrix Sine Wave for "CEO" (Cheema Y)
function CyberMatrixVisualizer({ isPlaying }: { isPlaying: boolean }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-b from-[#06241a] to-[#020e0a] overflow-hidden">
      {/* Emerald Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.35)_0%,transparent_70%)]" />
      
      {/* Cyber Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(16,185,129,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.06)_1px,transparent_1px)] bg-[size:16px_16px]" />

      {/* Sine Waves */}
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 300 150">
        <motion.path
          d="M0,75 Q37.5,25 75,75 T150,75 T225,75 T300,75"
          fill="none"
          stroke="#10b981"
          strokeWidth="3"
          strokeLinecap="round"
          className="drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]"
          animate={{
            d: isPlaying
              ? [
                  "M0,75 Q37.5,15 75,75 T150,75 T225,75 T300,75",
                  "M0,75 Q37.5,125 75,75 T150,75 T225,75 T300,75",
                  "M0,75 Q37.5,25 75,75 T150,75 T225,75 T300,75"
                ]
              : "M0,75 Q37.5,70 75,75 T150,75 T225,75 T300,75"
          }}
          transition={{
            duration: 0.8,
            repeat: isPlaying ? Infinity : 0,
            ease: "easeInOut"
          }}
        />
        <motion.path
          d="M0,75 Q37.5,115 75,75 T150,75 T225,75 T300,75"
          fill="none"
          stroke="#34d399"
          strokeWidth="1.5"
          opacity="0.6"
          animate={{
            d: isPlaying
              ? [
                  "M0,75 Q37.5,135 75,75 T150,75 T225,75 T300,75",
                  "M0,75 Q37.5,35 75,75 T150,75 T225,75 T300,75",
                  "M0,75 Q37.5,115 75,75 T150,75 T225,75 T300,75"
                ]
              : "M0,75 Q37.5,80 75,75 T150,75 T225,75 T300,75"
          }}
          transition={{
            duration: 0.9,
            repeat: isPlaying ? Infinity : 0,
            ease: "easeInOut"
          }}
        />
      </svg>

      {/* Central Cyber Node */}
      <div className="relative z-10 flex flex-col items-center gap-1 font-mono text-emerald-400">
        <span className="rounded border border-emerald-500/40 bg-emerald-950/80 px-2 py-0.5 text-[11px] font-bold shadow-lg">
          CEO // CHEEMA Y
        </span>
        <span className="text-[10px] text-emerald-300/80">
          {isPlaying ? "HARMONIC SYNC: 100%" : "STREAM STANDBY"}
        </span>
      </div>

      <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 rounded-md border border-emerald-500/40 bg-black/60 px-2 py-0.5 font-mono text-[9px] text-emerald-300 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
        <span>CYBER MATRIX · 132 BPM</span>
      </div>
    </div>
  );
}

// 4. Vintage Equalizer / VU Meter for "All Eyez on Me" (2Pac)
function VintageEqualizerVisualizer({ isPlaying }: { isPlaying: boolean }) {
  const columns = [
    [1, 1, 1, 0, 0],
    [1, 1, 1, 1, 0],
    [1, 1, 1, 1, 1],
    [1, 1, 1, 1, 0],
    [1, 1, 1, 0, 0],
    [1, 1, 1, 1, 1],
    [1, 1, 1, 1, 0],
    [1, 1, 0, 0, 0]
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between p-4 bg-gradient-to-b from-[#2e1704] to-[#100701] overflow-hidden">
      {/* Amber Warmth Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.35)_0%,transparent_70%)]" />

      {/* Top VU Meter Heading */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9.5px] text-amber-400/90 border-b border-amber-500/30 pb-1.5">
        <span>WEST COAST STEREO VU</span>
        <span className="text-amber-300 font-bold">−3 dB CLIP</span>
      </div>

      {/* LED Segment Bar Matrix */}
      <div className="relative z-10 grid grid-cols-8 gap-1.5 items-end py-2">
        {columns.map((col, cIdx) => (
          <div key={cIdx} className="flex flex-col-reverse gap-1 items-center">
            {col.map((active, rIdx) => {
              const isLit = isPlaying ? Math.random() > 0.3 : active === 1;
              const color =
                rIdx >= 4
                  ? "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.8)]"
                  : rIdx >= 3
                  ? "bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.8)]"
                  : "bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]";

              return (
                <span
                  key={rIdx}
                  className={`h-2.5 w-full rounded-xs transition-opacity duration-150 ${
                    isLit ? color : "bg-neutral-800/80 opacity-30"
                  }`}
                />
              );
            })}
          </div>
        ))}
      </div>

      {/* 2Pac Badge */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-amber-200">
        <span className="font-bold tracking-wider">2PAC · ALL EYEZ ON ME</span>
        <span className="text-[9px] text-amber-400/70">96 BPM MASTER</span>
      </div>

      <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 rounded-md border border-amber-500/40 bg-black/60 px-2 py-0.5 font-mono text-[9px] text-amber-300 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-ping" />
        <span>VINTAGE VU EQ · 2PAC</span>
      </div>
    </div>
  );
}

function MusicVisualizerCard({
  track,
  isActive,
  onToggle
}: {
  track: MusicTrack;
  isActive: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-5 transition-all duration-300 ${
        isActive
          ? "border-accent bg-accent/15 shadow-[0_0_40px_rgba(201,167,109,0.28)] scale-[1.02]"
          : "border-line glass hover:border-accent/40 hover:bg-surface-2/60"
      }`}
    >
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute -inset-10 opacity-30 blur-2xl transition-opacity duration-500 group-hover:opacity-60"
        style={{
          background: `radial-gradient(circle at 50% 0%, rgba(${track.glowColor}, 0.5), transparent 70%)`
        }}
      />

      <div className="relative">
        {/* Dynamic Canvas / SVG Visualizer Screen */}
        <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl border border-line-soft bg-surface shadow-inner">
          {track.visualizerType === "neon-spectrum" && (
            <NeonSpectrumVisualizer isPlaying={isActive} />
          )}
          {track.visualizerType === "radar-oscilloscope" && (
            <RadarOscilloscopeVisualizer isPlaying={isActive} />
          )}
          {track.visualizerType === "cyber-matrix" && (
            <CyberMatrixVisualizer isPlaying={isActive} />
          )}
          {track.visualizerType === "vintage-equalizer" && (
            <VintageEqualizerVisualizer isPlaying={isActive} />
          )}

          {/* Floating Play/Pause Trigger */}
          <button
            onClick={onToggle}
            aria-label={isActive ? "Pause track" : "Play track"}
            className="absolute bottom-3 right-3 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-accent text-[#111] shadow-2xl transition-transform hover:scale-110 hover:bg-accent-2 active:scale-95 cursor-pointer"
          >
            {isActive ? (
              <svg width="15" height="15" viewBox="0 0 14 14" fill="currentColor">
                <rect x="2" y="1" width="3.5" height="12" rx="1" />
                <rect x="8.5" y="1" width="3.5" height="12" rx="1" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 14 14" fill="currentColor" className="translate-x-0.5">
                <path d="M2 1.2v11.6c0 .9 1 1.5 1.8 1L13 8.9c.7-.5.7-1.5 0-2L3.8.2C3 -.3 2 .3 2 1.2z" />
              </svg>
            )}
          </button>
        </div>

        {/* Track details */}
        <div className="mt-4">
          <div className="flex items-start justify-between gap-2">
            <h4 className="truncate text-base font-bold text-ink group-hover:text-white">
              {track.title}
            </h4>
            <span className="font-mono text-[11px] text-muted-2 shrink-0">
              {track.duration}
            </span>
          </div>
          <p className="truncate font-mono text-xs text-accent-2 mt-0.5 font-medium">
            {track.artist}
          </p>
          <div className="flex items-center gap-2 text-xs text-muted-2 mt-1 font-mono">
            <span>{track.genre}</span>
            <span>·</span>
            <span>{track.vibe}</span>
          </div>
        </div>
      </div>

      {/* Footer Playback Status */}
      <div className="relative mt-4 pt-3 border-t border-line flex items-center justify-between font-mono text-[11px]">
        <span className={isActive ? "text-emerald-400 font-semibold" : "text-muted-2"}>
          {isActive ? "● Now Playing" : "Ready to Stream"}
        </span>
        <span
          className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
          style={{
            background: `${track.accentColor}20`,
            color: track.accentColor
          }}
        >
          {track.bpm} BPM
        </span>
      </div>
    </motion.div>
  );
}

export function MusicSection() {
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const toggleTrack = (track: MusicTrack) => {
    if (activeTrackId === track.id) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setActiveTrackId(null);
      setCurrentTrackAudio(null);
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      const audio = new Audio(track.audioSrc);
      audio.volume = 0.6;
      audioRef.current = audio;
      setCurrentTrackAudio(audio);

      audio.addEventListener("ended", () => {
        setActiveTrackId(null);
      });

      audio
        .play()
        .then(() => {
          setActiveTrackId(track.id);
        })
        .catch((err) => {
          console.warn("Audio playback prevented:", err);
        });
    }
  };

  return (
    <section id="music" className="mx-auto max-w-6xl px-6 py-28 scroll-mt-20">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.19em] text-accent">
            10 / Heavy Rotation &amp; Soundtracks
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] text-ink sm:text-5xl">
            Currently Listening
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
            The high-energy anthems, heavy rhythm, and focus soundtracks powering long coding sessions and system architectures. Featuring live interactive audio visualizers for each track.
          </p>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {musicTracks.map((track) => (
          <MusicVisualizerCard
            key={track.id}
            track={track}
            isActive={activeTrackId === track.id}
            onToggle={() => toggleTrack(track)}
          />
        ))}
      </div>
    </section>
  );
}
