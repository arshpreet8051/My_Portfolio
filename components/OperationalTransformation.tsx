"use client";

import { motion } from "framer-motion";
import { SectionHead } from "@/components/Experience";

const operations = [
  {
    title: "Service Desk digitization",
    type: "OPERATIONS AUTOMATION",
    description:
      "Case auto-assignment across 10 active bins, advisor productivity views and quality reporting. Removes recurring manual allocation effort.",
    metric: "16 hours/day",
    note: "Estimated allocation effort removed"
  },
  {
    title: "Daksh LMS",
    type: "LEARNING PLATFORM",
    description:
      "In-house training and assessment workflows, with role-based access and onboarding visibility.",
    metric: "200+",
    note: "New hires trained"
  },
  {
    title: "CFM & fault workflows",
    type: "NETWORK OPERATIONS",
    description:
      "Proactive fault-management improvements, reporting and operational visibility for faster response.",
    metric: "Automation",
    note: "Process and reporting enhancements"
  }
];

export function OperationalTransformation() {
  return (
    <section id="operations" className="border-y border-line bg-surface/80 py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead
          num="04"
          eyebrow="OPERATIONAL TRANSFORMATION"
          title="Less manual. More meaningful."
          subtitle="Additional initiatives across Service Desk, learning and fault management."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {operations.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex min-h-[320px] flex-col border border-line bg-surface-2 p-8 transition-colors duration-300 hover:border-accent/50"
            >
              <span className="font-mono text-[10px] tracking-[0.19em] text-accent">
                {String(i + 1).padStart(2, "0")} / {item.type}
              </span>
              <h3 className="mt-6 text-2xl font-medium tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>

              <div className="mt-auto border-t border-line pt-5">
                <div className="font-serif text-3xl text-accent">{item.metric}</div>
                <div className="mt-1 text-xs text-muted">{item.note}</div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
