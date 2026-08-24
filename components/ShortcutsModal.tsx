"use client";

import { motion, AnimatePresence } from "framer-motion";

export function ShortcutsModal({
  isOpen,
  onClose
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const shortcuts = [
    { key: "⌘ K / Ctrl K", desc: "Open Command Palette (Search & Navigation)" },
    { key: "~ (Tilde)", desc: "Open Developer CLI Terminal" },
    { key: "?", desc: "Show this Keyboard Shortcuts cheat sheet" },
    { key: "Esc", desc: "Close any active overlay / modal" }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.15 }}
            className="relative w-full max-w-md rounded-2xl border border-line bg-surface p-6 shadow-2xl overflow-hidden font-sans"
          >
            <div className="flex items-center justify-between border-b border-line pb-3">
              <h3 className="font-mono text-xs uppercase tracking-wider text-accent-2 font-semibold">
                // Keyboard Shortcuts
              </h3>
              <button
                onClick={onClose}
                className="text-muted hover:text-white transition-colors text-xs font-mono"
              >
                [Esc]
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {shortcuts.map((s, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-xl border border-line-soft bg-surface-2 p-3 text-xs"
                >
                  <span className="text-muted">{s.desc}</span>
                  <kbd className="rounded-lg border border-line bg-surface px-2 py-1 font-mono text-[11px] font-bold text-accent-2">
                    {s.key}
                  </kbd>
                </div>
              ))}
            </div>

            <div className="mt-5 text-center font-mono text-[11px] text-muted-2">
              Pro-tip: Press <kbd className="text-white">~</kbd> at any time to enter CLI mode.
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
