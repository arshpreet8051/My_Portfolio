"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { systemArchitectures, type ArchNode } from "@/lib/data";

export function SystemArchitecture() {
  const [activeArchKey, setActiveArchKey] = useState<"subseaops" | "rca">("subseaops");
  const currentArch = systemArchitectures[activeArchKey];
  const [selectedNode, setSelectedNode] = useState<ArchNode>(currentArch.nodes[0]);

  const handleArchSwitch = (key: "subseaops" | "rca") => {
    setActiveArchKey(key);
    setSelectedNode(systemArchitectures[key].nodes[0]);
  };

  return (
    <section id="architecture" className="mx-auto max-w-6xl px-6 py-28">
      {/* Header */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-accent-2">
            // System Architecture &amp; Dataflow
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            How the systems actually run.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            End-to-end data pipeline from raw telemetry probes and high-speed syslog streams
            down to real-time spatial dashboards and automated ticket dispatch.
          </p>
        </div>

        {/* Tab switch */}
        <div className="inline-flex rounded-xl border border-line bg-surface p-1">
          <button
            onClick={() => handleArchSwitch("subseaops")}
            className={`rounded-lg px-4 py-2 font-mono text-xs font-medium transition-all ${
              activeArchKey === "subseaops"
                ? "bg-accent/20 text-ink shadow-[0_0_20px_rgba(110,107,244,0.3)] border border-accent/40"
                : "text-muted hover:text-ink"
            }`}
          >
            SubseaOPS Telemetry
          </button>
          <button
            onClick={() => handleArchSwitch("rca")}
            className={`rounded-lg px-4 py-2 font-mono text-xs font-medium transition-all ${
              activeArchKey === "rca"
                ? "bg-accent/20 text-ink shadow-[0_0_20px_rgba(110,107,244,0.3)] border border-accent/40"
                : "text-muted hover:text-ink"
            }`}
          >
            RCA Validation Engine
          </button>
        </div>
      </div>

      {/* Main Diagram Area */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        {/* Node Pipeline Flow */}
        <div className="relative rounded-2xl border border-line glass p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-xs font-medium text-ink">
                {currentArch.title}
              </span>
            </div>
            <span className="font-mono text-[11px] text-muted-2">
              Click any node to inspect
            </span>
          </div>

          {/* Connected Node Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            {currentArch.nodes.map((node, index) => {
              const isSelected = selectedNode.id === node.id;
              return (
                <motion.div
                  key={node.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedNode(node)}
                  className={`group relative cursor-pointer rounded-xl border p-4 transition-all duration-200 ${
                    isSelected
                      ? "border-accent bg-accent/15 shadow-[0_0_25px_rgba(110,107,244,0.25)]"
                      : "border-line bg-surface-2/60 hover:border-line-soft hover:bg-surface-2"
                  }`}
                >
                  {/* Step & metric pill */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-[10px] uppercase tracking-wider ${
                        isSelected ? "text-accent-2 font-semibold" : "text-muted-2"
                      }`}
                    >
                      {node.step}
                    </span>
                    <span className="rounded-full bg-surface px-2 py-0.5 font-mono text-[10px] text-accent-2 border border-line">
                      {node.metric}
                    </span>
                  </div>

                  {/* Title */}
                  <h4 className="mt-2.5 text-sm font-semibold text-ink group-hover:text-white">
                    {node.label}
                  </h4>

                  {/* Tech stack badge */}
                  <div className="mt-3 flex items-center gap-1.5 font-mono text-[11px] text-muted">
                    <span className="text-accent-2">⚡</span>
                    <span className="truncate">{node.tech}</span>
                  </div>

                  {/* Active node indicator */}
                  {isSelected && (
                    <motion.div
                      layoutId="active-arch-ring"
                      className="pointer-events-none absolute inset-0 rounded-xl border-2 border-accent"
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Pipeline flow summary indicator */}
          <div className="mt-6 flex items-center justify-between border-t border-line pt-4 font-mono text-[11px] text-muted">
            <span className="flex items-center gap-2">
              <span className="text-emerald-400">●</span> Stream Latency: &lt; 20ms
            </span>
            <span>Target Availability: 99.999%</span>
          </div>
        </div>

        {/* Node Deep-Dive Inspector Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedNode.id + activeArchKey}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col justify-between rounded-2xl border border-line glass p-6 sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-md border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[11px] font-medium text-accent-2">
                  {selectedNode.step}
                </span>
                <span className="font-mono text-xs text-muted-2">Node Inspector</span>
              </div>

              <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">
                {selectedNode.label}
              </h3>

              <div className="mt-4 rounded-xl border border-line bg-surface-2 p-3 font-mono text-xs text-ink">
                <span className="text-muted-2">// Core Technology</span>
                <p className="mt-1 text-accent-2 font-medium">{selectedNode.tech}</p>
              </div>

              <div className="mt-5">
                <h5 className="font-mono text-[11px] uppercase tracking-wider text-muted-2">
                  System Responsibility &amp; Execution
                </h5>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {selectedNode.description}
                </p>
              </div>

              <div className="mt-5 border-t border-line pt-4">
                <h5 className="font-mono text-[11px] uppercase tracking-wider text-muted-2">
                  Operational Metric
                </h5>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-mono text-2xl font-bold text-ink">
                    {selectedNode.metric}
                  </span>
                  <span className="font-mono text-xs text-emerald-400">Validated</span>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-line-soft bg-surface/50 p-3 text-[11px] text-muted-2 font-mono">
              💡 Integrated with automated escalation hooks &amp; real-time telemetry pipelines.
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
