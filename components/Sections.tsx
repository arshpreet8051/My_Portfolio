"use client";

import { motion } from "framer-motion";
import { skills, education, achievements, publications } from "@/lib/data";
import { SectionHead } from "@/components/Experience";
import { GlassCard } from "@/components/ui/GlassCard";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-28 scroll-mt-20">
      <SectionHead eyebrow="Stack" title="Technologies I build with." />
      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(skills).map(([group, items], i) => (
          <motion.div
            key={group}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
          >
            <GlassCard className="h-full p-6">
              <h4 className="mb-4 font-mono text-[11px] uppercase tracking-wider text-muted-2">
                {group}
              </h4>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-line bg-surface-2 px-2.5 py-1.5 text-xs text-ink font-mono"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function PublicationsSection() {
  return (
    <section id="publications" className="mx-auto max-w-6xl px-6 py-12 scroll-mt-20">
      <SectionHead eyebrow="Research" title="Publications &amp; Papers." />
      <div className="mt-8 space-y-4">
        {publications.map((pub, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-line glass p-6 sm:p-7 shadow-lg"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-line pb-3 mb-3">
              <span className="font-mono text-xs text-accent-2 font-semibold">
                {pub.publisher} · {pub.date}
              </span>
              <span className="font-mono text-xs text-emerald-400 font-bold">
                {pub.metrics}
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
              {pub.title}
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
              {pub.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function EducationAndAchievements() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-28 scroll-mt-20">
      <div className="grid grid-cols-1 gap-14 md:grid-cols-2">
        <div>
          <SectionHead eyebrow="Achievements" title="Recognition along the way." />
          <ul className="mt-8 space-y-3">
            {achievements.map((a, i) => (
              <li key={i} className="flex gap-3 text-sm text-muted leading-relaxed">
                <span className="text-accent-2 font-bold">›</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <SectionHead eyebrow="Education" title="Academic Background." />
          <div className="mt-8 space-y-6">
            {education.map((e) => (
              <div key={e.school} className="border-l-2 border-accent/40 pl-5">
                <h4 className="font-bold text-ink text-base">{e.school}</h4>
                <p className="mt-1 font-mono text-xs text-muted-2">{e.meta}</p>
                <p className="mt-2 font-mono text-xs font-semibold text-accent-2">{e.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-32 text-center scroll-mt-20">
      {/* Avatar presence stamp */}
      <div className="mx-auto mb-6 flex h-28 w-28 items-end justify-center overflow-hidden rounded-full border-2 border-accent/40 bg-gradient-to-b from-surface-2 to-bg shadow-2xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/avatar/standing_.png"
          alt="Arshpreet Singh"
          className="h-[95%] w-auto object-contain drop-shadow-md"
        />
      </div>

      <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-accent-2">
        // Direct Channels &amp; Outreach
      </p>
      <h2 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        Have a system worth{" "}
        <span className="accent-gradient-text">automating?</span>
      </h2>
      <p className="mx-auto mt-4 max-w-lg text-sm text-muted">
        Always open for high-impact software engineering roles, full-stack B2B platform challenges, and distributed systems discussions.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <a
          href="mailto:arshpreet1322@outlook.com"
          className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-bg transition-transform hover:scale-105 shadow-lg cursor-pointer"
        >
          arshpreet1322@outlook.com
        </a>
        <a
          href="tel:+918968538051"
          className="rounded-full border border-line bg-surface px-5 py-3 text-sm text-ink transition-colors hover:border-white/40 font-mono text-xs"
        >
          +91 896 853 8051
        </a>
        <a
          href="https://linkedin.com/in/arshpreet8051"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-line bg-surface px-5 py-3 text-sm text-ink transition-colors hover:border-white/40"
        >
          LinkedIn ↗
        </a>
        <a
          href="https://github.com/arshpreet1322"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-line bg-surface px-5 py-3 text-sm text-muted hover:text-ink transition-colors"
        >
          GitHub ↗
        </a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-line px-6 py-8 font-mono text-[11px] text-muted-2">
      <span>© {new Date().getFullYear()} Arshpreet Singh · Software Engineer @ Airtel</span>
      <span>Built with Next.js, TypeScript, Tailwind CSS &amp; Framer Motion.</span>
    </footer>
  );
}
