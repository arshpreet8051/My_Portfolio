"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  personalInfo,
  skills,
  experience,
  projects,
  achievements
} from "@/lib/data";

interface HistoryItem {
  command: string;
  output: React.ReactNode;
}

export function TerminalModal({
  isOpen,
  onClose
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      command: "welcome",
      output: (
        <div className="space-y-1 text-xs">
          <p className="text-accent-2 font-semibold">
            Arshpreet Singh CLI [v2.4.0-release] (x86_64-apple-darwin)
          </p>
          <p className="text-muted">
            Type <span className="text-white font-mono font-bold">help</span> to view available commands or press <span className="text-white font-mono font-bold">Esc</span> to exit.
          </p>
        </div>
      )
    }
  ]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto focus on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Scroll to bottom on output change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  // Global key listener for escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const executeCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim();
    if (!trimmed) return;

    setCommandHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    const args = trimmed.split(" ");
    const command = args[0].toLowerCase();
    const subarg = args[1]?.toLowerCase();

    let output: React.ReactNode;

    switch (command) {
      case "help":
        output = (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
            <div><span className="text-accent-2 font-bold">whoami</span> - About Arshpreet</div>
            <div><span className="text-accent-2 font-bold">skills [--list]</span> - Technical capabilities</div>
            <div><span className="text-accent-2 font-bold">projects</span> - Production systems built</div>
            <div><span className="text-accent-2 font-bold">experience</span> - Work &amp; role history</div>
            <div><span className="text-accent-2 font-bold">achievements</span> - Honors &amp; awards</div>
            <div><span className="text-accent-2 font-bold">contact [--email]</span> - Direct reach info</div>
            <div><span className="text-accent-2 font-bold">resume</span> - Open ATS resume</div>
            <div><span className="text-accent-2 font-bold">clear</span> - Clear screen</div>
            <div><span className="text-accent-2 font-bold">exit</span> - Close terminal</div>
          </div>
        );
        break;

      case "whoami":
        output = (
          <div className="space-y-1 text-xs leading-relaxed">
            <p className="text-white font-semibold">{personalInfo.name} — {personalInfo.title} @ {personalInfo.company}</p>
            <p className="text-muted">{personalInfo.heroSubtitle}</p>
            <p className="text-accent-2 text-[11px]">Location: {personalInfo.location} | Status: {personalInfo.status}</p>
          </div>
        );
        break;

      case "skills":
        output = (
          <div className="space-y-2 text-xs">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group}>
                <span className="text-accent-2 font-bold">{group}: </span>
                <span className="text-muted">{items.join(", ")}</span>
              </div>
            ))}
          </div>
        );
        break;

      case "projects":
        output = (
          <div className="space-y-3 text-xs">
            {projects.map((p, i) => (
              <div key={i} className="border-l-2 border-accent/40 pl-3">
                <div className="flex justify-between font-semibold text-white">
                  <span>{p.title}</span>
                  <span className="text-accent-2">{p.metric}</span>
                </div>
                <p className="text-muted mt-0.5">{p.description}</p>
                <p className="text-[11px] text-muted-2 mt-1">Stack: {p.tags.join(" · ")}</p>
              </div>
            ))}
          </div>
        );
        break;

      case "experience":
        output = (
          <div className="space-y-3 text-xs">
            {experience.map((e, i) => (
              <div key={i} className="border-l-2 border-emerald-500/40 pl-3">
                <div className="flex justify-between font-semibold text-white">
                  <span>{e.role} — {e.org}</span>
                  <span className="text-muted-2 text-[11px]">{e.time}</span>
                </div>
                <ul className="mt-1 list-disc pl-4 space-y-1 text-muted text-[11px]">
                  {e.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );
        break;

      case "achievements":
        output = (
          <ul className="list-disc pl-4 space-y-1 text-xs text-muted">
            {achievements.map((a, i) => (
              <li key={i}><span className="text-white">{a}</span></li>
            ))}
          </ul>
        );
        break;

      case "visitors":
      case "views":
        const currentVisits = typeof window !== "undefined" ? localStorage.getItem("portfolio_total_visits") || "1003" : "1003";
        const visitorId = typeof window !== "undefined" ? localStorage.getItem("portfolio_my_visitor_id") || "1003" : "1003";
        output = (
          <div className="space-y-1.5 text-xs">
            <p className="text-emerald-400 font-bold">🟢 Live Visitors Analytics</p>
            <p className="text-white">Total Views: <span className="font-bold text-accent-2">{currentVisits} views</span> (Base: 1,002)</p>
            <p className="text-muted">Your Session: <span className="text-emerald-400 font-bold">Visitor #{visitorId}</span></p>
          </div>
        );
        break;

      case "contact":
        if (subarg === "--email") {
          output = <p className="text-xs text-white">Email: {personalInfo.email}</p>;
        } else {
          output = (
            <div className="space-y-1 text-xs">
              <p>Email: <a href={`mailto:${personalInfo.email}`} className="text-accent-2 underline">{personalInfo.email}</a></p>
              <p>Phone: <span className="text-white">{personalInfo.phone}</span></p>
              <p>LinkedIn: <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-accent-2 underline">{personalInfo.linkedin}</a></p>
              <p>GitHub: <a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-accent-2 underline">{personalInfo.github}</a></p>
            </div>
          );
        }
        break;

      case "resume":
        window.open("/resume", "_blank");
        output = <p className="text-xs text-emerald-400">Opening resume in new tab (/resume)...</p>;
        break;

      case "clear":
        setHistory([]);
        setInput("");
        return;

      case "exit":
      case "quit":
        onClose();
        return;

      case "date":
        output = <p className="text-xs text-muted">{new Date().toString()}</p>;
        break;

      default:
        output = (
          <p className="text-xs text-rose-400">
            command not found: {trimmed}. Type <span className="text-white font-bold">help</span> to view commands.
          </p>
        );
        break;
    }

    setHistory((prev) => [...prev, { command: trimmed, output }]);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      executeCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIdx = historyIndex + 1 < commandHistory.length ? historyIndex + 1 : historyIndex;
        setHistoryIndex(nextIdx);
        setInput(commandHistory[commandHistory.length - 1 - nextIdx] || "");
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(commandHistory[commandHistory.length - 1 - nextIdx] || "");
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput("");
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const available = ["help", "whoami", "skills", "projects", "experience", "achievements", "contact", "resume", "clear", "exit"];
      const match = available.find((c) => c.startsWith(input.toLowerCase()));
      if (match) setInput(match);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Terminal Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.2 }}
            className="relative flex h-[520px] w-full max-w-2xl flex-col rounded-2xl border border-line bg-surface shadow-2xl overflow-hidden font-mono"
          >
            {/* Top Titlebar */}
            <div className="flex items-center justify-between border-b border-line bg-surface-2 px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <button
                    onClick={onClose}
                    className="h-3 w-3 rounded-full bg-rose-500/80 hover:bg-rose-500 transition-colors"
                  />
                  <div className="h-3 w-3 rounded-full bg-amber-500/80" />
                  <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="ml-2 text-xs text-muted">arshpreet@portfolio: ~ (zsh)</span>
              </div>
              <span className="text-[11px] text-muted-2">Press [Esc] to exit</span>
            </div>

            {/* Terminal Body */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 text-xs scroll-smooth"
            >
              {history.map((item, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center gap-2 text-muted">
                    <span className="text-emerald-400">arshpreet@portfolio</span>
                    <span className="text-muted-2">:</span>
                    <span className="text-accent-2">~</span>
                    <span className="text-muted-2">$</span>
                    <span className="text-ink font-semibold">{item.command}</span>
                  </div>
                  <div className="pl-4">{item.output}</div>
                </div>
              ))}

              {/* Active Prompt Input */}
              <div className="flex items-center gap-2 text-muted pt-2">
                <span className="text-emerald-400">arshpreet@portfolio</span>
                <span className="text-muted-2">:</span>
                <span className="text-accent-2">~</span>
                <span className="text-muted-2">$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-transparent text-ink outline-none placeholder:text-muted-2 font-mono"
                  placeholder="type a command (e.g. help, whoami, projects)..."
                  autoFocus
                />
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
