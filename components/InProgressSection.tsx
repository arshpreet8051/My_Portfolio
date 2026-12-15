"use client";

import { motion } from "framer-motion";
import { SectionHead } from "@/components/Experience";

const exploratoryItems = [
  {
    name: "Full-population quality audits",
    state: "PROTOTYPING",
    detail:
      "Exploring rule-based and AI-assisted checks across complete SR journeys, with human-in-the-loop review for exceptions."
  },
  {
    name: "Enterprise AI connectivity",
    state: "EXPLORING",
    detail:
      "Integrating Gemini LLM via Airtel's AIBridge for additional quality and training workflows; actively scoped and not claimed as deployed."
  },
  {
    name: "Care Manager live API",
    state: "REQUIREMENTS",
    detail:
      "Live Service Desk mail data integration, pending downstream API contracts, implementation, and validation."
  }
];

const stateStyles: Record<string, string> = {
  PROTOTYPING: "border-[#d9b87c]/40 bg-[#d9b87c]/10 text-[#d9b87c]",
  EXPLORING: "border-accent/40 bg-accent/10 text-accent-2",
  REQUIREMENTS: "border-line bg-surface-2 text-muted"
};

export function InProgressSection() {
  return (
    <section id="in-progress" className="mx-auto max-w-6xl px-6 py-24 scroll-mt-20">
      <SectionHead
        num="05"
        eyebrow="IN PROGRESS"
        title="The next frontier."
        subtitle="Exploratory engineering and upcoming platform initiatives, deliberately separated from delivered production outcomes."
      />

      <div className="mt-10 divide-y divide-line border-y border-line">
        {exploratoryItems.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center py-7"
          >
            <div className="md:col-span-4">
              <h3 className="text-lg sm:text-xl font-medium text-ink">{item.name}</h3>
            </div>
            <div className="md:col-span-6">
              <p className="text-sm leading-relaxed text-muted">{item.detail}</p>
            </div>
            <div className="md:col-span-2 md:text-right">
              <span
                className={`inline-block rounded-md border px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] ${
                  stateStyles[item.state] ?? "border-line text-muted"
                }`}
              >
                {item.state}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
