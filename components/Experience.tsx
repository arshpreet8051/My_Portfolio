"use client";

import { motion } from "framer-motion";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-28 scroll-mt-20">
      <SectionHead num="08" eyebrow="Log" title="Experience, in order." />

      <div className="relative mt-14 space-y-10 border-l border-line pl-8">
        {experience.map((role, i) => (
          <motion.div
            key={role.role + i}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <span className="absolute -left-[37px] top-1 h-3 w-3 rounded-full border-2 border-accent-2 bg-bg" />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <span className="font-semibold text-ink">{role.role}</span>
                <span className="text-muted"> · </span>
                <span className="font-mono text-sm text-accent-2">{role.org}</span>
              </div>
              <span className="font-mono text-xs text-muted-2">{role.time}</span>
            </div>
            <ul className="mt-4 space-y-2">
              {role.bullets.map((b, j) => (
                <li key={j} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-0.5 text-accent-2">›</span>
                  {b}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  subtitle,
  num
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  num?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.19em] text-accent">
        {num ? `${num} / ` : "// "}
        {eyebrow}
      </p>
      <h2 className="text-3xl font-medium tracking-[-0.04em] text-ink sm:text-5xl leading-[1.12]">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted">{subtitle}</p>}
    </div>
  );
}
