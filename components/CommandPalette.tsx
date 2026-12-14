"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo } from "@/lib/data";

interface CommandItem {
  id: string;
  title: string;
  category: "Navigation" | "Actions" | "Resources";
  shortcut?: string;
  icon: string;
  action: () => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  onOpenTerminal
}: {
  isOpen: boolean;
  onClose: () => void;
  onOpenTerminal: () => void;
}) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const navigateTo = (id: string) => {
    onClose();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const commands: CommandItem[] = [
    {
      id: "nav-home",
      title: "Jump to Hero / Top",
      category: "Navigation",
      shortcut: "H",
      icon: "🏠",
      action: () => navigateTo("top")
    },
    {
      id: "nav-impact",
      title: "Measured Impact & Numbers",
      category: "Navigation",
      shortcut: "N",
      icon: "📊",
      action: () => navigateTo("impact")
    },
    {
      id: "nav-quality360",
      title: "Quality360 Flagship Case Study",
      category: "Navigation",
      shortcut: "Q",
      icon: "✦",
      action: () => navigateTo("quality360")
    },
    {
      id: "nav-work",
      title: "Selected Projects & Systems",
      category: "Navigation",
      shortcut: "W",
      icon: "💼",
      action: () => navigateTo("work")
    },
    {
      id: "nav-operations",
      title: "Operational Transformation",
      category: "Navigation",
      shortcut: "O",
      icon: "⚙️",
      action: () => navigateTo("operations")
    },
    {
      id: "nav-in-progress",
      title: "In Progress / Exploratory R&D",
      category: "Navigation",
      shortcut: "R",
      icon: "🔭",
      action: () => navigateTo("in-progress")
    },
    {
      id: "nav-cli",
      title: "Developer Shell & Telemetry",
      category: "Navigation",
      shortcut: "T",
      icon: "💻",
      action: () => navigateTo("terminal")
    },
    {
      id: "nav-visitors",
      title: "Live Visitors & Guestbook",
      category: "Navigation",
      shortcut: "V",
      icon: "🟢",
      action: () => navigateTo("visitors")
    },
    {
      id: "nav-exp",
      title: "Work Experience & Airtel Track Record",
      category: "Navigation",
      shortcut: "E",
      icon: "📜",
      action: () => navigateTo("experience")
    },
    {
      id: "nav-highlights",
      title: "Milestone Wall & LinkedIn Highlights",
      category: "Navigation",
      shortcut: "L",
      icon: "🏆",
      action: () => navigateTo("highlights")
    },
    {
      id: "nav-music",
      title: "Currently Listening Music & Visualizers",
      category: "Navigation",
      shortcut: "M",
      icon: "🎵",
      action: () => navigateTo("music")
    },
    {
      id: "nav-interests",
      title: "Off-Duty / Perspectives & Interests",
      category: "Navigation",
      shortcut: "I",
      icon: "🔥",
      action: () => navigateTo("interests")
    },
    {
      id: "nav-skills",
      title: "Tech Stack & Skills Matrix",
      category: "Navigation",
      shortcut: "S",
      icon: "🛠️",
      action: () => navigateTo("skills")
    },
    {
      id: "nav-inspiration",
      title: "First-Principles Thinkers (Inspiration)",
      category: "Navigation",
      shortcut: "P",
      icon: "🧠",
      action: () => navigateTo("inspiration")
    },
    {
      id: "nav-contact",
      title: "Get In Touch",
      category: "Navigation",
      shortcut: "C",
      icon: "✉️",
      action: () => navigateTo("contact")
    },
    {
      id: "act-terminal",
      title: "Open Developer CLI Terminal (~)",
      category: "Actions",
      shortcut: "~",
      icon: "💻",
      action: () => {
        onClose();
        onOpenTerminal();
      }
    },
    {
      id: "act-resume",
      title: "Download Official Resume PDF (Google Drive)",
      category: "Resources",
      shortcut: "PDF",
      icon: "📄",
      action: () => {
        onClose();
        window.open(personalInfo.resumeUrl, "_blank");
      }
    },
    {
      id: "act-resume-view",
      title: "View ATS Resume Web Version",
      category: "Resources",
      icon: "📑",
      action: () => {
        onClose();
        window.open("/resume", "_blank");
      }
    },
    {
      id: "act-resume-api",
      title: "Inspect Raw Resume JSON API",
      category: "Resources",
      shortcut: "API",
      icon: "🔌",
      action: () => {
        onClose();
        window.open("/api/resume", "_blank");
      }
    },
    {
      id: "act-copy-email",
      title: `Copy Email (${personalInfo.email})`,
      category: "Actions",
      icon: "📋",
      action: () => {
        onClose();
        navigator.clipboard.writeText(personalInfo.email);
      }
    }
  ];

  const filtered = commands.filter(
    (c) =>
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % (filtered.length || 1));
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filtered[selectedIndex]) {
          filtered[selectedIndex].action();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.15 }}
            className="relative w-full max-w-xl rounded-2xl border border-line bg-surface shadow-2xl overflow-hidden"
          >
            {/* Input Bar */}
            <div className="flex items-center border-b border-line px-4 py-3.5">
              <span className="text-muted mr-3 text-sm">🔍</span>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Type a command or jump to section..."
                className="flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted font-sans"
              />
              <span className="rounded bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-muted border border-line">
                ESC
              </span>
            </div>

            {/* Command List */}
            <div className="max-h-[360px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="p-6 text-center text-xs text-muted font-mono">
                  No matching commands found.
                </div>
              ) : (
                filtered.map((cmd, idx) => {
                  const isSelected = idx === selectedIndex;
                  return (
                    <div
                      key={cmd.id}
                      onClick={() => cmd.action()}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`flex cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-xs transition-colors ${
                        isSelected
                          ? "bg-accent/20 text-white font-medium"
                          : "text-muted hover:bg-surface-2 hover:text-ink"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-sm">{cmd.icon}</span>
                        <span>{cmd.title}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-muted-2">
                          {cmd.category}
                        </span>
                        {cmd.shortcut && (
                          <kbd className="rounded border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-muted">
                            {cmd.shortcut}
                          </kbd>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-line bg-surface-2/60 px-4 py-2 text-[11px] font-mono text-muted-2">
              <span>Use ↑ ↓ to navigate</span>
              <span>↵ to select</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
