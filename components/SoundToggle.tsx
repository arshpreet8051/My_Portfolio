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
  className = "",
  iconOnly = false
}: {
  className?: string;
  iconOnly?: boolean;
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
        audio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {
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
      type="button"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleToggle}
      aria-label={isPlaying ? "Mute ambient sound" : "Play ambient sound"}
      title={isPlaying ? "Sound ON — Click to mute" : "Sound OFF — Click to play"}
      className={`inline-flex items-center justify-center rounded-full border border-line bg-surface-2/90 font-mono text-xs text-muted backdrop-blur-md transition-all hover:border-accent/50 hover:text-ink shadow-sm shrink-0 ${
        iconOnly ? "h-8 w-8 p-0" : "gap-2 px-3 py-1.5"
      } ${isPlaying ? "border-accent/50 bg-accent/15 text-accent" : ""} ${className}`}
    >
      {isPlaying ? (
        <>
          <span className="flex items-center gap-0.5 h-3" aria-hidden="true">
            <span className="w-0.5 h-2.5 bg-accent rounded-full animate-[pulse_0.6s_ease-in-out_infinite]" />
            <span className="w-0.5 h-1.5 bg-accent rounded-full animate-[pulse_0.8s_ease-in-out_infinite_0.2s]" />
            <span className="w-0.5 h-3 bg-accent rounded-full animate-[pulse_0.5s_ease-in-out_infinite_0.4s]" />
          </span>
          {!iconOnly && <span className="text-[11px] text-accent font-semibold">Sound ON</span>}
        </>
      ) : (
        <>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="text-muted"
          >
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <line x1="22" y1="9" x2="16" y2="15" />
            <line x1="16" y1="9" x2="22" y2="15" />
          </svg>
          {!iconOnly && <span className="text-[11px] text-muted-2">Sound OFF</span>}
        </>
      )}
    </motion.button>
  );
}
