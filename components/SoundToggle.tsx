"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  getOpeningAudio,
  toggleOpeningSound,
  subscribeOpeningSound
} from "@/lib/audioManager";

let globalAutoplayTriggered = false;

export function SoundToggle({
  className = ""
}: {
  className?: string;
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeOpeningSound((playing) => {
      setIsPlaying(playing);
    });

    if (!globalAutoplayTriggered) {
      globalAutoplayTriggered = true;

      const audio = getOpeningAudio();
      if (audio) {
        // Attempt initial autoplay
        audio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {
            // Autoplay blocked: attach single user gesture listener
            const onFirstGesture = () => {
              window.removeEventListener("pointerdown", onFirstGesture);
              window.removeEventListener("keydown", onFirstGesture);
              window.removeEventListener("touchstart", onFirstGesture);
              
              audio.play().then(() => setIsPlaying(true)).catch(() => {});
            };

            window.addEventListener("pointerdown", onFirstGesture, { once: true });
            window.addEventListener("keydown", onFirstGesture, { once: true });
            window.addEventListener("touchstart", onFirstGesture, { once: true });
          });
      }
    }

    return () => {
      unsubscribe();
    };
  }, []);

  const handleToggle = () => {
    toggleOpeningSound();
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleToggle}
      title={isPlaying ? "Mute entering sound" : "Play entering sound"}
      className={`inline-flex items-center gap-2 rounded-full border border-line bg-surface/90 px-3 py-1.5 font-mono text-xs text-muted backdrop-blur-md transition-all hover:border-white/30 hover:text-ink shadow-sm ${
        isPlaying ? "border-accent/40 bg-accent/15 text-accent-2" : ""
      } ${className}`}
    >
      {isPlaying ? (
        <>
          <span className="flex items-center gap-0.5 h-3">
            <span className="w-0.5 h-3 bg-emerald-400 rounded-full animate-[pulse_0.6s_ease-in-out_infinite]" />
            <span className="w-0.5 h-2 bg-emerald-400 rounded-full animate-[pulse_0.8s_ease-in-out_infinite_0.2s]" />
            <span className="w-0.5 h-3.5 bg-emerald-400 rounded-full animate-[pulse_0.5s_ease-in-out_infinite_0.4s]" />
            <span className="w-0.5 h-1.5 bg-emerald-400 rounded-full animate-[pulse_0.7s_ease-in-out_infinite_0.1s]" />
          </span>
          <span className="text-[11px] text-emerald-300 font-semibold">Sound ON</span>
        </>
      ) : (
        <>
          <span className="text-xs">🔈</span>
          <span className="text-[11px] text-muted-2">Sound OFF</span>
        </>
      )}
    </motion.button>
  );
}