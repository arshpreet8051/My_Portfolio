"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  personalInfo,
  skills,
  experience,
  projects,
  achievements,
  publications
} from "@/lib/data";

interface HistoryItem {
  command: string;
  output: React.ReactNode;
}

const telemetryStreamLogs = [
  { time: "00:00:01", tag: "SUBSEA-OPS", level: "DEMO", msg: "Simulated undersea segment SEG-ALPHA-01 polling healthy (RTT: 42ms)" },
  { time: "00:00:03", tag: "TELEMETRY", level: "SIM", msg: "Route flap damping check active across sample edge nodes" },
  { time: "00:00:05", tag: "RCA-ENGINE", level: "PARSE", msg: "Processed 12,450 sample syslogs in 1.84ms · 92% benchmark precision" },
  { time: "00:00:08", tag: "QUALITY-360", level: "AUDIT", msg: "Sample audit batch validated · SLA tracking workflow verified" },
  { time: "00:00:11", tag: "DAKSH-LMS", level: "AI", msg: "Gemini LLM via Airtel's AIBridge question bank workflow active (−56% effort)" },
  { time: "00:00:14", tag: "SUBSEA-OPS", level: "HEALTH", msg: "Demo landing station pair aligned and reporting normal state" },
  { time: "00:00:18", tag: "CACHE-CORE", level: "SYNC", msg: "Redis cache synchronized · Cluster demo latency 0.8ms" }
];

export function DeveloperCli({
  onOpenModal
}: {
  onOpenModal?: () => void;
}) {
  const [activeTab, setActiveTab] = useState<"cli" | "telemetry" | "health">("cli");
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      command: "welcome",
      output: (
        <div className="space-y-2 text-xs">
          <p className="text-accent-2 font-semibold">
            Arshpreet Singh Systems CLI [v2.4.0-production] (x86_64-apple-darwin)
          </p>
          <p className="text-muted leading-relaxed">
            Welcome to the interactive developer shell. Click any quick command pill below or type in the terminal.
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1 text-[11px]">
            <span className="text-muted-2">Suggested:</span>
            <span className="text-emerald-400 font-semibold font-mono">whoami</span>
            <span className="text-muted-2">·</span>
            <span className="text-accent-2 font-semibold font-mono">projects</span>
            <span className="text-muted-2">·</span>
            <span className="text-sky-400 font-semibold font-mono">publications</span>
            <span className="text-muted-2">·</span>
            <span className="text-amber-400 font-semibold font-mono">resume</span>
          </div>
        </div>
      )
    }
  ]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [liveLogs, setLiveLogs] = useState(telemetryStreamLogs);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-stream telemetry logs periodically when in telemetry tab
  useEffect(() => {
    if (activeTab !== "telemetry") return;
    const interval = setInterval(() => {
      const randomLog = telemetryStreamLogs[Math.floor(Math.random() * telemetryStreamLogs.length)];
      const now = new Date().toTimeString().split(" ")[0];
      setLiveLogs((prev) => [...prev.slice(-14), { ...randomLog, time: now }]);
    }, 2400);
    return () => clearInterval(interval);
  }, [activeTab]);

  // Scroll to bottom on output change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, liveLogs, activeTab]);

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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            <div><span className="text-accent-2 font-bold font-mono">whoami</span> - Bio, Airtel role &amp; metrics</div>
            <div><span className="text-accent-2 font-bold font-mono">skills</span> - Grouped technical capabilities</div>
            <div><span className="text-accent-2 font-bold font-mono">projects</span> - Production systems built</div>
            <div><span className="text-accent-2 font-bold font-mono">experience</span> - Airtel automation track record</div>
            <div><span className="text-accent-2 font-bold font-mono">publications</span> - SCI-indexed Springer research</div>
            <div><span className="text-accent-2 font-bold font-mono">achievements</span> - Gold Medalist &amp; Keynote honors</div>
            <div><span className="text-accent-2 font-bold font-mono">visitors</span> - Live visitor statistics &amp; session ID</div>
            <div><span className="text-accent-2 font-bold font-mono">resume</span> - Open verified Google Drive resume</div>
            <div><span className="text-accent-2 font-bold font-mono">contact</span> - Direct channels (email, phone, LinkedIn)</div>
            <div><span className="text-accent-2 font-bold font-mono">neofetch</span> - System specs &amp; environment card</div>
            <div><span className="text-accent-2 font-bold font-mono">clear</span> - Clear terminal window</div>
          </div>
        );
        break;

      case "whoami":
        output = (
          <div className="space-y-1.5 text-xs leading-relaxed">
            <p className="text-white font-bold">
              {personalInfo.name} — {personalInfo.title} @ {personalInfo.company}
            </p>
            <p className="text-muted">{personalInfo.heroSubtitle}</p>
            <div className="flex flex-wrap gap-3 pt-1 text-[11px]">
              <span className="text-emerald-400">📍 {personalInfo.location}</span>
              <span className="text-accent-2">⚡ Status: {personalInfo.status}</span>
            </div>
          </div>
        );
        break;

      case "skills":
      case "stack":
        output = (
          <div className="space-y-2 text-xs">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group} className="border-l-2 border-accent/40 pl-2.5">
                <span className="text-accent-2 font-bold font-mono">{group}: </span>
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
                  <span className="text-accent-2 font-mono">{p.metric}</span>
                </div>
                <p className="text-muted mt-0.5">{p.description}</p>
                <p className="text-[11px] text-muted-2 mt-1 font-mono">Stack: {p.tags.join(" · ")}</p>
              </div>
            ))}
          </div>
        );
        break;

      case "publications":
      case "papers":
        output = (
          <div className="space-y-2 text-xs">
            {publications.map((pub, i) => (
              <div key={i} className="border-l-2 border-cyan-400/40 pl-3">
                <p className="font-bold text-white">{pub.title}</p>
                <p className="text-accent-2 font-mono text-[11px]">{pub.publisher} · {pub.metrics}</p>
                <p className="text-muted mt-0.5">{pub.description}</p>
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
                  <span className="text-muted-2 text-[11px] font-mono">{e.time}</span>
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
          <ul className="list-disc pl-4 space-y-1.5 text-xs text-muted">
            {achievements.map((a, i) => (
              <li key={i}><span className="text-white font-medium">{a}</span></li>
            ))}
          </ul>
        );
        break;

      case "visitors":
      case "views":
        const currentVisits = typeof window !== "undefined" ? localStorage.getItem("portfolio_total_visits") || "1,048" : "1,048";
        const visitorId = typeof window !== "undefined" ? localStorage.getItem("portfolio_my_visitor_id") || "1048" : "1048";
        output = (
          <div className="space-y-2 text-xs rounded-xl border border-line bg-surface-2 p-3">
            <div className="flex items-center justify-between">
              <span className="text-white font-bold font-mono">🟢 Live Visitors Analytics</span>
              <span className="text-emerald-400 font-mono text-[11px]">● Active Counter</span>
            </div>
            <p className="text-muted leading-relaxed">
              Total Page Visits: <span className="text-emerald-400 font-bold font-mono">{currentVisits} views</span>
            </p>
            <p className="text-muted">
              Your Session: <span className="text-white font-bold font-mono">Visitor #{visitorId}</span>
            </p>
            <p className="text-[11px] text-muted-2">
              Scroll down to the <a href="#visitors" className="text-accent-2 underline font-semibold">Visitors Hub section</a> for live guestbook signatures!
            </p>
          </div>
        );
        break;

      case "contact":
        if (subarg === "--email") {
          output = <p className="text-xs text-white">Email: {personalInfo.email}</p>;
        } else {
          output = (
            <div className="space-y-1.5 text-xs">
              <p>Email: <a href={`mailto:${personalInfo.email}`} className="text-accent-2 underline">{personalInfo.email}</a></p>
              <p>Phone: <span className="text-white">{personalInfo.phone}</span></p>
              <p>LinkedIn: <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-accent-2 underline">{personalInfo.linkedin}</a></p>
              <p>GitHub: <a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-accent-2 underline">{personalInfo.github}</a></p>
            </div>
          );
        }
        break;

      case "resume":
        if (typeof window !== "undefined") {
          window.open(personalInfo.resumeUrl, "_blank");
        }
        output = <p className="text-xs text-emerald-400">Opening Arshpreet&apos;s Official Resume (Google Drive PDF)...</p>;
        break;

      case "neofetch":
      case "specs":
        output = (
          <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-4 text-xs font-mono p-2">
            <div className="text-accent-2 select-none text-[10px] leading-tight">
              {`
   /\\_/\\  
  ( o.o )  ARSHPREET
   > ^ <   SYSTEMS
  /     \\  AIRTEL DEV
              `}
            </div>
            <div className="space-y-1 text-muted">
              <div><span className="text-white font-bold">OS:</span> Platform Linux 6.8.0-x86_64</div>
              <div><span className="text-white font-bold">Host:</span> Portfolio Telemetry Shell (Demo Mode)</div>
              <div><span className="text-white font-bold">Role:</span> Software Engineer · Full-Stack &amp; Platform @ Airtel Business</div>
              <div><span className="text-white font-bold">Experience:</span> 2.5+ years</div>
              <div><span className="text-white font-bold">Stack:</span> Python, React, Node.js, SQL, Gemini LLM (AIBridge)</div>
              <div><span className="text-white font-bold">Honors:</span> BTech IT Gold Medalist (9.6 GPA) · Best L2 Speaker</div>
              <div><span className="text-white font-bold">Research:</span> Springer SCI Publication (574+ Accesses)</div>
            </div>
          </div>
        );
        break;

      case "clear":
        setHistory([]);
        setInput("");
        return;

      default:
        output = (
          <p className="text-xs text-rose-400">
            command not found: <span className="text-white font-mono">{trimmed}</span>. Type <span className="text-white font-bold">help</span> or click the pills above.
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
      const available = ["help", "whoami", "skills", "projects", "experience", "publications", "achievements", "visitors", "resume", "contact", "neofetch", "clear"];
      const match = available.find((c) => c.startsWith(input.toLowerCase()));
      if (match) setInput(match);
    }
  };

  return (
    <section id="terminal" className="mx-auto max-w-6xl px-6 py-24 scroll-mt-20">
      {/* Section Head */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.19em] text-accent">
            06 / Interactive Developer Shell
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] text-ink sm:text-5xl">
            Live Systems CLI &amp; NOC Telemetry
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Explore engineering specs, production project details, real-time telemetry streaming, and visitor analytics directly from the interactive terminal.
          </p>
        </div>

        {/* Avatar companion pill with transparent pose */}
        <div className="flex items-center gap-3 rounded-2xl border border-line glass p-2.5 shadow-lg">
          <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-surface-2 border border-line-soft flex items-end justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/avatar/swagger.webp"
              alt="Arshpreet companion"
              className="h-full w-auto object-contain"
            />
          </div>
          <div className="text-left">
            <span className="block font-mono text-[11px] font-semibold text-white">
              Terminal Companion
            </span>
            <span className="block font-mono text-[10px] text-emerald-400">
              ● Ready for commands
            </span>
          </div>
        </div>
      </div>

      {/* Terminal Main Window Frame */}
      <div className="mt-10 overflow-hidden rounded-2xl border border-line glass shadow-2xl">
        {/* Title Bar & Tabs */}
        <div className="flex flex-wrap items-center justify-between border-b border-line bg-surface-2/90 px-4 py-3 gap-3">
          {/* Traffic Lights */}
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="h-3 w-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="h-3 w-3 rounded-full bg-emerald-500/80 inline-block" />
            </div>
            <span className="ml-2 font-mono text-xs text-muted truncate">
              arshpreet@macbook: ~/portfolio (zsh)
            </span>
          </div>

          {/* Tab Switcher */}
          <div className="flex items-center gap-1 rounded-xl bg-surface p-1 border border-line">
            <button
              onClick={() => setActiveTab("cli")}
              className={`rounded-lg px-3 py-1 font-mono text-xs transition-all cursor-pointer ${
                activeTab === "cli"
                  ? "bg-accent/20 text-white font-semibold border border-accent/40 shadow-sm"
                  : "text-muted hover:text-ink"
              }`}
            >
              🖥️ Interactive Shell
            </button>
            <button
              onClick={() => setActiveTab("telemetry")}
              className={`rounded-lg px-3 py-1 font-mono text-xs transition-all cursor-pointer ${
                activeTab === "telemetry"
                  ? "bg-accent/20 text-white font-semibold border border-accent/40 shadow-sm"
                  : "text-muted hover:text-ink"
              }`}
            >
              ⚡ NOC Telemetry Stream
            </button>
            <button
              onClick={() => setActiveTab("health")}
              className={`rounded-lg px-3 py-1 font-mono text-xs transition-all cursor-pointer ${
                activeTab === "health"
                  ? "bg-accent/20 text-white font-semibold border border-accent/40 shadow-sm"
                  : "text-muted hover:text-ink"
              }`}
            >
              📊 System Health
            </button>
          </div>
        </div>

        {/* Quick Command Action Toolbar (when on CLI tab) */}
        {activeTab === "cli" && (
          <div className="flex flex-wrap items-center gap-1.5 border-b border-line bg-surface/50 px-4 py-2 text-xs font-mono">
            <span className="text-muted-2 text-[11px] mr-1">Quick Run:</span>
            {["whoami", "projects", "skills", "experience", "publications", "achievements", "visitors", "resume", "neofetch", "clear"].map((cmd) => (
              <button
                key={cmd}
                onClick={() => executeCommand(cmd)}
                className="rounded-md border border-line bg-surface-2 px-2 py-0.5 text-[11px] text-muted hover:border-accent/40 hover:text-white transition-colors active:scale-95 cursor-pointer"
              >
                ${cmd}
              </button>
            ))}
          </div>
        )}

        {/* Tab 1: Interactive CLI View */}
        {activeTab === "cli" && (
          <div
            ref={scrollRef}
            onClick={() => inputRef.current?.focus()}
            className="h-[420px] overflow-y-auto p-5 font-mono text-xs space-y-4 cursor-text bg-bg/80"
          >
            {history.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center gap-2 text-muted">
                  <span className="text-emerald-400 font-semibold">arshpreet@portfolio</span>
                  <span className="text-muted-2">:</span>
                  <span className="text-accent-2 font-medium">~</span>
                  <span className="text-muted-2">$</span>
                  <span className="text-ink font-semibold">{item.command}</span>
                </div>
                <div className="pl-4">{item.output}</div>
              </div>
            ))}

            {/* Active Prompt Input */}
            <div className="flex items-center gap-2 text-muted pt-2">
              <span className="text-emerald-400 font-semibold">arshpreet@portfolio</span>
              <span className="text-muted-2">:</span>
              <span className="text-accent-2 font-medium">~</span>
              <span className="text-muted-2">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent text-ink outline-none placeholder:text-muted-2 font-mono caret-accent-2"
                placeholder="type a command (e.g. whoami, projects, publications, help)..."
              />
            </div>
          </div>
        )}

        {/* Tab 2: Live NOC Telemetry Stream */}
        {activeTab === "telemetry" && (
          <div
            ref={scrollRef}
            className="h-[420px] overflow-y-auto p-5 font-mono text-xs space-y-2.5 bg-bg/80"
          >
            <div className="mb-3 flex items-center justify-between border-b border-line pb-2">
              <span className="text-emerald-400 font-semibold flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Live Subsea &amp; Automation Stream (AS9498)
              </span>
              <span className="text-muted-2 text-[11px]">Interval: 2.4s poll</span>
            </div>
            {liveLogs.map((log, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-start gap-3 py-0.5"
              >
                <span className="text-muted-2 font-mono text-[11px] whitespace-nowrap">[{log.time}]</span>
                <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                  log.level === "SUCCESS" || log.level === "HEALTH"
                    ? "bg-emerald-500/20 text-emerald-300"
                    : log.level === "PARSE"
                    ? "bg-purple-500/20 text-purple-300"
                    : log.level === "AUDIT"
                    ? "bg-sky-500/20 text-sky-300"
                    : "bg-blue-500/20 text-blue-300"
                }`}>
                  {log.tag}
                </span>
                <span className="text-muted flex-1">{log.msg}</span>
              </motion.div>
            ))}
          </div>
        )}

        {/* Tab 3: System Health View */}
        {activeTab === "health" && (
          <div className="h-[420px] overflow-y-auto p-6 font-mono text-xs bg-bg/80 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl border border-line bg-surface-2 p-4">
                <span className="text-muted-2 text-[10.5px] block uppercase">Network Latency</span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-emerald-400">1.4ms</span>
                  <span className="text-muted text-[11px]">NOC Edge</span>
                </div>
                <div className="mt-2 h-1.5 w-full bg-surface rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-400 w-[95%]" />
                </div>
              </div>

              <div className="rounded-xl border border-line bg-surface-2 p-4">
                <span className="text-muted-2 text-[10.5px] block uppercase">Platform Architecture</span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-accent-2">2.5+ yrs</span>
                  <span className="text-muted text-[11px]">Production Delivery</span>
                </div>
                <div className="mt-2 h-1.5 w-full bg-surface rounded-full overflow-hidden">
                  <div className="h-full bg-accent w-[92%]" />
                </div>
              </div>

              <div className="rounded-xl border border-line bg-surface-2 p-4">
                <span className="text-muted-2 text-[10.5px] block uppercase">Portfolio Telemetry Mode</span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-white">Simulated</span>
                  <span className="text-emerald-400 text-[11px]">● No Internal Data</span>
                </div>
                <div className="mt-2 h-1.5 w-full bg-surface rounded-full overflow-hidden">
                  <div className="h-full bg-accent-2 w-[94%]" />
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-line bg-surface-2 p-4 space-y-3">
              <h4 className="text-white font-semibold text-xs">// Shipped Platforms Overview (Sanitized Metrics)</h4>
              <div className="space-y-2 text-[11px] text-muted">
                <div className="flex justify-between border-b border-line pb-1.5">
                  <span>Airtel SubseaOPS Monitoring Dashboard</span>
                  <span className="text-emerald-400 font-semibold">−10 min / SR Resolution</span>
                </div>
                <div className="flex justify-between border-b border-line pb-1.5">
                  <span>Python RCA Regex Classifier Engine</span>
                  <span className="text-emerald-400 font-semibold">92% Precision (3s Log Audit)</span>
                </div>
                <div className="flex justify-between border-b border-line pb-1.5">
                  <span>Quality360 SR Governance Portal</span>
                  <span className="text-emerald-400 font-semibold">700+ Users · +20% Audit Efficiency</span>
                </div>
                <div className="flex justify-between">
                  <span>Daksh LMS Gemini AIBridge Workflow</span>
                  <span className="text-emerald-400 font-semibold">−56% Manual Effort</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Terminal Bottom Footer Status */}
        <div className="flex flex-wrap items-center justify-between border-t border-line bg-surface-2/80 px-4 py-2.5 font-mono text-[11px] text-muted-2 gap-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Connected (x86_64)
            </span>
            <span>UTF-8</span>
            <span>Next.js / Node / Python</span>
          </div>

          <div className="flex items-center gap-2">
            <span>Press <kbd className="rounded border border-line bg-surface px-1 text-[10px] text-muted">~</kbd> for global modal</span>
          </div>
        </div>
      </div>
    </section>
  );
}