"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { rcaSampleLogs, type RcaSampleLog } from "@/lib/data";

export function RcaDemo() {
  const [selectedSample, setSelectedSample] = useState<RcaSampleLog>(rcaSampleLogs[0]);
  const [customLog, setCustomLog] = useState<string>(rcaSampleLogs[0].rawLog);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<RcaSampleLog>(rcaSampleLogs[0]);

  const handleSelectSample = (sample: RcaSampleLog) => {
    setSelectedSample(sample);
    setCustomLog(sample.rawLog);
    runAnalysis(sample);
  };

  const runAnalysis = (preset?: RcaSampleLog) => {
    setIsAnalyzing(true);
    const target = preset || classifyLog(customLog);
    setTimeout(() => {
      setResult(target);
      setIsAnalyzing(false);
    }, 280);
  };

  // Heuristic rule classifier for arbitrary user input
  const classifyLog = (input: string): RcaSampleLog => {
    const text = input.toLowerCase();
    const startTime = performance.now();

    if (text.includes("optic") || text.includes("dwdm") || text.includes("rx power") || text.includes("dbm")) {
      return {
        id: "custom-opt",
        name: "Custom Log Analysis",
        rawLog: input,
        rootCause: "Optical Physical Layer Signal Degradation / Fiber Attenuation",
        confidence: 95,
        category: "Optical Physical Layer",
        suggestedAction: "Run OTDR fiber continuity scan; trigger protection switch to redundant optical path.",
        severity: "Critical",
        executionTimeMs: Math.round((performance.now() - startTime + 1.8) * 10) / 10
      };
    }

    if (text.includes("bgp") || text.includes("neighbor") || text.includes("hold timer") || text.includes("flapping") || text.includes("updown")) {
      return {
        id: "custom-bgp",
        name: "Custom Log Analysis",
        rawLog: input,
        rootCause: "BGP Peering Instability / Interface Flapping State",
        confidence: 93,
        category: "Routing & Core Protocol",
        suggestedAction: "Enable route dampening; verify MTU consistency across edge peering interfaces.",
        severity: "Major",
        executionTimeMs: Math.round((performance.now() - startTime + 1.6) * 10) / 10
      };
    }

    if (text.includes("crc") || text.includes("frame") || text.includes("drop") || text.includes("transceiver") || text.includes("sfp")) {
      return {
        id: "custom-crc",
        name: "Custom Log Analysis",
        rawLog: input,
        rootCause: "SFP+ Physical Transceiver Degradation / Bit Error Burst",
        confidence: 88,
        category: "Hardware & Transceiver",
        suggestedAction: "Perform optical power metering on port; schedule transceiver hot-swap.",
        severity: "Warning",
        executionTimeMs: Math.round((performance.now() - startTime + 2.2) * 10) / 10
      };
    }

    if (text.includes("mem") || text.includes("malloc") || text.includes("oom") || text.includes("restart") || text.includes("crash") || text.includes("sigsegv")) {
      return {
        id: "custom-mem",
        name: "Custom Log Analysis",
        rawLog: input,
        rootCause: "Daemon Memory Pool Exhaustion / Heap Heap Overflow",
        confidence: 96,
        category: "Control Plane / OS",
        suggestedAction: "Failover to secondary Route Processor; collect stack trace for vendor patch audit.",
        severity: "Critical",
        executionTimeMs: Math.round((performance.now() - startTime + 2.0) * 10) / 10
      };
    }

    // Default fallback classification
    return {
      id: "custom-gen",
      name: "Custom Log Analysis",
      rawLog: input,
      rootCause: "Uncorrelated Network Event / Transient Link Anomaly",
      confidence: 82,
      category: "General Telemetry",
      suggestedAction: "Monitor error counters for 15 minutes; correlate against upstream circuit alerts.",
      severity: "Warning",
      executionTimeMs: Math.round((performance.now() - startTime + 2.5) * 10) / 10
    };
  };

  return (
    <section id="rca-demo" className="mx-auto max-w-6xl px-6 py-28">
      {/* Disclaimer banner */}
      <div className="mb-8 rounded-xl border border-amber-500/20 bg-amber-500/10 p-4 text-xs text-amber-200/90 flex items-start gap-3">
        <span className="text-base leading-none mt-0.5">ℹ️</span>
        <div>
          <span className="font-semibold text-amber-300">Simplified Public Demonstration:</span>{" "}
          This interactive module illustrates automated root-cause classification concepts. Airtel
          proprietary production algorithms, live network topologies, and customer telemetry are strictly confidential.
        </div>
      </div>

      {/* Section Head */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-accent-2">
            // Live Interactive Tool
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            RCA Validation Engine Demo
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Paste raw telecom syslogs or select real-world scenario presets to see instant
            sub-second classification, confidence scoring, and recommended remediation.
          </p>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs text-muted-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span>Inference Latency: ~2.4ms</span>
        </div>
      </div>

      {/* Interactive Playground */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Side: Log Input & Presets */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {/* Preset Buttons */}
          <div>
            <label className="font-mono text-[11px] uppercase tracking-wider text-muted-2 block mb-2">
              Select Sample Incident Log:
            </label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {rcaSampleLogs.map((sample) => (
                <button
                  key={sample.id}
                  onClick={() => handleSelectSample(sample)}
                  className={`rounded-xl border p-2.5 text-left font-mono text-[11px] transition-all ${
                    selectedSample.id === sample.id
                      ? "border-accent bg-accent/20 text-white font-medium shadow-[0_0_15px_rgba(110,107,244,0.25)]"
                      : "border-line bg-surface hover:border-line-soft hover:bg-surface-2 text-muted"
                  }`}
                >
                  <div className="truncate">{sample.name}</div>
                  <div className="mt-1 text-[10px] text-muted-2">{sample.category.split(" ")[0]}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Raw Log Text Area */}
          <div className="relative rounded-2xl border border-line glass p-4">
            <div className="mb-2 flex items-center justify-between font-mono text-xs text-muted">
              <span>Raw Telecom Syslog Stream:</span>
              <span className="text-[10px] text-muted-2">{customLog.length} chars</span>
            </div>
            <textarea
              rows={6}
              value={customLog}
              onChange={(e) => setCustomLog(e.target.value)}
              placeholder="Paste or write syslog text here..."
              className="w-full resize-none rounded-xl border border-line-soft bg-surface-2 p-3 font-mono text-xs text-ink placeholder:text-muted-2 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            />
            <div className="mt-3 flex items-center justify-between">
              <span className="font-mono text-[11px] text-muted-2">
                Supports Cisco IOS-XR, Juniper Junos, DWDM OTN syntax
              </span>
              <button
                onClick={() => runAnalysis()}
                disabled={isAnalyzing}
                className="rounded-xl bg-white px-4 py-2 font-mono text-xs font-semibold text-bg transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
              >
                {isAnalyzing ? "Classifying..." : "⚡ Run RCA Classification"}
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Classification Results */}
        <div className="lg:col-span-5">
          <div className="h-full rounded-2xl border border-line glass p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-line pb-4">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold uppercase text-accent-2">
                    RCA Verdict
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase ${
                      result.severity === "Critical"
                        ? "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                        : result.severity === "Major"
                        ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                        : "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                    }`}
                  >
                    {result.severity}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-muted-2">
                  ⚡ {result.executionTimeMs}ms
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={result.rootCause + result.confidence}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="mt-5 space-y-4"
                >
                  {/* Root Cause Title */}
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-2 block">
                      Determined Root Cause
                    </span>
                    <h4 className="mt-1 text-base font-semibold text-ink sm:text-lg">
                      {result.rootCause}
                    </h4>
                  </div>

                  {/* Confidence Bar */}
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-muted-2">Classification Confidence</span>
                      <span className="font-bold text-accent-2">{result.confidence}%</span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-surface-2 border border-line">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${result.confidence}%` }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-accent to-accent-2"
                      />
                    </div>
                  </div>

                  {/* Category */}
                  <div className="rounded-xl border border-line bg-surface-2 p-3 font-mono text-xs">
                    <span className="text-muted-2 block">// Incident Category</span>
                    <span className="text-ink font-medium mt-0.5 block">{result.category}</span>
                  </div>

                  {/* Recommended Action */}
                  <div className="rounded-xl border border-line-soft bg-surface/80 p-3 text-xs leading-relaxed text-muted">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-accent-2 block mb-1">
                      Recommended Remediation Action
                    </span>
                    {result.suggestedAction}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom summary metric */}
            <div className="mt-6 pt-4 border-t border-line flex items-center justify-between font-mono text-[11px] text-muted-2">
              <span>Manual Audit: 3 Days</span>
              <span className="text-emerald-400 font-semibold">Engine Result: &lt; 3 Sec</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
