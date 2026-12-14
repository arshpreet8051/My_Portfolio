"use client";

import { motion } from "framer-motion";
import { SectionHead } from "@/components/Experience";

const impactMetrics = [
  {
    value: "700+",
    label: "Quality360 users",
    detail: "Reported monthly user base across GSMC workflows"
  },
  {
    value: "10",
    label: "Service Desk bins",
    detail: "Automated case allocation across active bins"
  },
  {
    value: "480h",
    label: "Monthly capacity returned",
    detail: "Estimated from 16 hours/day × 30 days"
  },
  {
    value: "200+",
    label: "New hires trained",
    detail: "Daksh LMS · reported onboarding adoption"
  }
];

export function ImpactStrip() {
  return (
    <section id="impact" className="border-y border-line bg-surface/80 py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead
          num="01"
          eyebrow="THE NUMBERS"
          title="Outcomes over output."
          subtitle="A selection of adoption and operational outcomes. Estimated savings are explicitly identified."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-line divide-y sm:divide-y-0 sm:divide-x divide-line overflow-hidden">
          {impactMetrics.map((item, i) => (
            <motion.article
              key={item.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative p-7 transition-colors duration-300 hover:bg-white/[0.025]"
            >
              <div className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-accent">
                {item.value}
              </div>
              <h3 className="mt-4 text-sm font-semibold text-ink">{item.label}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
