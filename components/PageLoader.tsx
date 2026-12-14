"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINES = [
  "Initializing systems...",
  "Loading portfolio modules...",
  "Compiling experience data...",
  "Ready.",
];

export function PageLoader({ onDone }: { onDone: () => void }) {
  const [lineIndex, setLineIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  const handleDone = useCallback(onDone, [onDone]);

  useEffect(() => {
    // Advance through terminal lines
    const lineInterval = setInterval(() => {
      setLineIndex((prev) => {
        if (prev < LINES.length - 1) return prev + 1;
        clearInterval(lineInterval);
        return prev;
      });
    }, 420);

    // Animate progress bar via rAF
    const startTime = Date.now();
    const duration = 3000;
    let raf: number;
    const progressFrame = () => {
      const elapsed = Date.now() - startTime;
      const p = Math.min((elapsed / duration) * 100, 100);
      setProgress(p);
      if (p < 100) {
        raf = requestAnimationFrame(progressFrame);
      } else {
        setTimeout(() => {
          setVisible(false);
          setTimeout(handleDone, 600);
        }, 180);
      }
    };
    raf = requestAnimationFrame(progressFrame);

    return () => {
      clearInterval(lineInterval);
      cancelAnimationFrame(raf);
    };
  }, [handleDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.55, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#090a0b] overflow-hidden"
        >
          {/* Ambient radial glows */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(201,167,109,0.16)_0%,transparent_70%)] blur-2xl" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgba(217,188,134,0.1)_0%,transparent_70%)] blur-xl" />
          </div>

          {/* Subtle animated grid overlay */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          {/* Main card */}
          <div className="relative z-10 flex flex-col items-center gap-8 px-6 w-full max-w-xs sm:max-w-sm">
            {/* Logo / Monogram */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="flex flex-col items-center gap-1"
            >
              <span
                className="font-mono text-4xl font-bold tracking-tighter select-none"
                style={{
                  background:
                    "linear-gradient(135deg, #f3eee5 0%, #d9bc86 55%, #c9a76d 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                ARSH / SINGH.
              </span>
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#f3eee5]/35 uppercase">
                Portfolio · v3.0
              </span>
            </motion.div>

            {/* Terminal log lines */}
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.4 }}
              className="w-full rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-3 font-mono text-[11px] text-white/40 backdrop-blur-sm"
              style={{ minHeight: "76px" }}
            >
              {LINES.slice(0, lineIndex + 1).map((line, i) => (
                <div key={i} className="flex items-center gap-2 leading-relaxed">
                  <span className="text-[#c9a76d]">›</span>
                  <span className={i === lineIndex ? "text-[#f3eee5]/80" : "text-[#f3eee5]/30"}>
                    {line}
                  </span>
                  {i === lineIndex && i < LINES.length - 1 && (
                    <motion.span
                      className="inline-block h-3 w-[2px] bg-[#c9a76d]"
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.7, repeat: Infinity }}
                    />
                  )}
                </div>
              ))}
            </motion.div>

            {/* Progress bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="w-full"
            >
              <div className="mb-2 flex justify-between font-mono text-[10px] text-white/25">
                <span>Loading</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className="h-full rounded-full transition-none"
                  style={{
                    width: `${progress}%`,
                    background: "linear-gradient(90deg, #9f7f4c, #c9a76d, #f3eee5)",
                    boxShadow: "0 0 12px rgba(201,167,109,0.65)",
                  }}
                />
              </div>
            </motion.div>

            {/* Pulsing dots */}
            <div className="flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="h-1 w-1 rounded-full bg-[#c9a76d]"
                  animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
