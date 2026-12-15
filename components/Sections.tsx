"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { skills, education, achievements, publications } from "@/lib/data";
import { SectionHead } from "@/components/Experience";
import { GlassCard } from "@/components/ui/GlassCard";
import { db } from "@/lib/firebase";
import { doc, onSnapshot } from "firebase/firestore";

export function Skills() {
  return (
    <section id="skills" className="border-t border-line bg-surface/60 py-28 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead num="12" eyebrow="TOOLKIT" title="The tools behind the work." />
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
    <section
      id="contact"
      className="relative border-t border-line py-32 text-center scroll-mt-20"
      style={{
        background: "radial-gradient(ellipse at 50% 90%, rgba(201, 167, 109, 0.14), #090a0b 62%)"
      }}
    >
      <div className="mx-auto max-w-4xl px-6">
        {/* Avatar presence stamp */}
        <div className="mx-auto mb-7 flex h-28 w-28 items-end justify-center overflow-hidden rounded-full border-2 border-accent/50 bg-gradient-to-b from-surface-2 to-bg shadow-[0_0_40px_rgba(201,167,109,0.2)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/avatar/standing.webp"
            alt="Arshpreet Singh portrait"
            className="h-[95%] w-auto object-contain drop-shadow-md"
          />
        </div>

        <p className="mb-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-accent">
          14 / LET&apos;S TALK · DIRECT CHANNELS
        </p>
        <h2 className="text-4xl font-medium tracking-[-0.04em] text-ink sm:text-6xl leading-[1.08]">
          Have a system
          <br />
          worth <em className="v3-em">building?</em>
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-sm sm:text-base text-muted">
          Open to high-impact software engineering roles, full-stack B2B platform ownership, and automation systems.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href="mailto:arshpreet1322@outlook.com"
            className="rounded-sm bg-accent px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#111] transition-all hover:-translate-y-0.5 hover:bg-accent-2 shadow-lg cursor-pointer"
          >
            arshpreet1322@outlook.com ↗
          </a>
          <a
            href="tel:+918968538051"
            className="rounded-sm border border-[#615b50] bg-surface px-5 py-3.5 font-mono text-xs text-ink transition-all hover:-translate-y-0.5 hover:border-accent"
          >
            +91 896 853 8051
          </a>
          <a
            href="https://linkedin.com/in/arshpreet8051"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm border border-[#615b50] bg-surface px-5 py-3.5 text-xs font-medium uppercase tracking-wider text-ink transition-all hover:-translate-y-0.5 hover:border-accent"
          >
            LinkedIn ↗
          </a>
          <a
            href="https://github.com/arshpreet1322"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm border border-line bg-surface px-5 py-3.5 text-xs font-medium uppercase tracking-wider text-muted hover:text-ink hover:border-accent transition-all"
          >
            GitHub ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const [viewsCount, setViewsCount] = useState<string>("1,059");

  useEffect(() => {
    const stored = localStorage.getItem("portfolio_total_visits");
    if (stored) {
      const parsed = parseInt(stored, 10);
      if (!Number.isNaN(parsed)) setViewsCount(parsed.toLocaleString());
    }

    if (!db) return;
    try {
      const unsub = onSnapshot(doc(db, "analytics", "visitors"), (snap) => {
        if (snap.exists() && typeof snap.data().totalVisits === "number") {
          setViewsCount(snap.data().totalVisits.toLocaleString());
        }
      });
      return () => unsub();
    } catch {
      // Fallback safely to stored/default count
    }
  }, []);

  return (
    <footer className="border-t border-line bg-surface/60">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-8 font-mono text-[10.5px] tracking-[0.12em] uppercase text-muted-2">
        <span>© {new Date().getFullYear()} ARSHPREET SINGH · SOFTWARE ENGINEER · FULL-STACK &amp; PLATFORM @ AIRTEL BUSINESS</span>
        <div className="flex items-center gap-4">
          <a
            href="#visitors"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-3 py-1 text-[10.5px] tracking-normal normal-case text-ink hover:border-accent/50 transition-colors"
            title="Live Visitors & Guestbook"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
            <span>{viewsCount} Views</span>
          </a>
          <a href="#top" className="text-accent hover:text-accent-2 transition-colors whitespace-nowrap">
            BACK TO TOP ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
