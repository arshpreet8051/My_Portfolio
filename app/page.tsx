"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  personalInfo,
  projects,
  experience,
  education,
  achievements,
  publications,
  skills
} from "@/lib/data";
import { InspirationShowcase } from "@/components/InspirationShowcase";
import { InterestsSection } from "@/components/InterestsSection";

const impact = [
  { value: "700+", label: "Quality360 users", detail: "Reported monthly user base · Dec 2026" },
  { value: "10", label: "Service Desk bins", detail: "Automated case allocation across active bins" },
  { value: "480h", label: "Monthly capacity returned", detail: "Estimated from 16 hours/day × 30 days" },
  { value: "200+", label: "New hires trained", detail: "Daksh LMS · reported adoption" }
];

const qualityModules = [
  "FO & Service Desk audits",
  "SR sampling & distribution",
  "JKQ assessments",
  "DIP checks",
  "Calibration",
  "Disputes & re-audits",
  "Leadership dashboards",
  "Productivity & KPI reporting"
];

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

const future = [
  {
    name: "Full-population quality audits",
    state: "PROTOTYPING",
    detail:
      "Exploring rule-based and AI-assisted checks across complete SR journeys, with human review for exceptions."
  },
  {
    name: "Enterprise AI connectivity",
    state: "EXPLORING",
    detail:
      "Gemini and Airtel AI bridge enablement for quality and training use cases; not claimed as deployed."
  },
  {
    name: "Care Manager live API",
    state: "REQUIREMENTS",
    detail: "Live Service Desk mail data integration, pending implementation and validation."
  }
];

const reveal = {
  initial: { opacity: 0, y: 25 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.7 }
};

function Heading({
  n,
  eyebrow,
  title,
  description
}: {
  n: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div {...reveal} className="v3-heading">
      <span className="v3-eyebrow">
        <b>{n}</b> / {eyebrow}
      </span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </motion.div>
  );
}

export default function Page() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  const links = [
    ["impact", "Impact"],
    ["quality360", "Quality360"],
    ["work", "Projects"],
    ["about", "About"],
    ["contact", "Contact"]
  ];

  return (
    <main className="v3-site">
      <header className="v3-nav">
        <a className="v3-brand" href="#top">
          ARSH<span> / </span> SINGH<span className="v3-dot">.</span>
        </a>
        <nav className={menu ? "v3-navlinks open" : "v3-navlinks"}>
          {links.map(([id, label]) => (
            <a key={id} onClick={() => setMenu(false)} href={"#" + id}>
              {label}
            </a>
          ))}
        </nav>
        <a
          className="v3-navcta"
          href={personalInfo.resumeUrl}
          target="_blank"
          rel="noreferrer"
        >
          Résumé ↗
        </a>
        <button
          className="v3-menu"
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setMenu(!menu)}
        >
          {menu ? "Close" : "Menu"}
        </button>
      </header>

      <section id="top" className="v3-hero">
        <div className="v3-halo" />
        <div className="v3-shell v3-hero-grid">
          <div className="v3-hero-copy">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="v3-kicker"
            >
              <span className="v3-pulse" /> BUILDING AT THE INTERSECTION OF SOFTWARE &amp; OPERATIONS
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.12 }}
            >
              Engineering
              <br />
              with <em>impact.</em>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              I&apos;m <strong>Arshpreet Singh.</strong> I build platforms that replace manual
              processes with dependable software, from the first requirement to production adoption.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="v3-hero-actions"
            >
              <a className="v3-button primary" href="#quality360">
                Explore my work <span>↗</span>
              </a>
              <a className="v3-button secondary" href="#contact">
                Let&apos;s connect ↗
              </a>
            </motion.div>
            <div className="v3-hero-foot">
              <span>AIRTEL BUSINESS · GURUGRAM</span>
              <span>SCROLL TO EXPLORE ↓</span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="v3-portrait"
          >
            <div className="v3-portrait-ring" />
            <Image
              src="/avatar/swagger.webp"
              alt="Illustrated portrait of Arshpreet"
              fill
              priority
              sizes="(max-width: 900px) 80vw, 440px"
              className="v3-portrait-img"
            />
            <span className="v3-portrait-label">01 / BUILDER &amp; PROBLEM SOLVER</span>
          </motion.div>
        </div>
      </section>

      <section id="impact" className="v3-section v3-impact">
        <div className="v3-shell">
          <Heading
            n="01"
            eyebrow="THE NUMBERS"
            title="Outcomes over output."
            description="A selection of adoption and operational outcomes. Estimated savings are explicitly identified."
          />
          <div className="v3-metrics">
            {impact.map((x, i) => (
              <motion.article
                {...reveal}
                key={x.label}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="v3-metric"
              >
                <strong>{x.value}</strong>
                <h3>{x.label}</h3>
                <p>{x.detail}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="quality360" className="v3-section v3-quality">
        <div className="v3-shell">
          <Heading
            n="02"
            eyebrow="FLAGSHIP PROJECT"
            title="One platform. A new way of working."
            description="Quality360, an in-house quality and operations platform built for GSMC workflows."
          />
          <div className="v3-feature">
            <div className="v3-feature-copy">
              <span className="v3-eyebrow">FEATURED CASE STUDY / 2026</span>
              <h3>
                Quality<span>360</span>
              </h3>
              <p>
                From spreadsheet-driven audits and disconnected reporting to a unified platform for
                quality governance, assessments, sampling, disputes and leadership visibility.
              </p>
              <div className="v3-feature-list">
                {qualityModules.map((x) => (
                  <span key={x}>↗ {x}</span>
                ))}
              </div>
              <div className="v3-feature-bottom">
                <strong>
                  700+ <small>users</small>
                </strong>
                <span>Live platform · growing adoption</span>
              </div>
            </div>
            <button
              type="button"
              className="v3-feature-visual"
              onClick={() => setActive("Quality360")}
              aria-label="Expand Quality360 screenshot"
            >
              <div className="v3-browser">
                <i />
                <i />
                <i />
                <span>quality360 / platform preview</span>
              </div>
              <div className="v3-feature-image">
                <Image
                  src="/projects/quality360.png"
                  alt="Quality360 interface preview"
                  fill
                  sizes="(max-width: 900px) 90vw, 570px"
                  className="v3-screenshot"
                />
              </div>
              <span className="v3-expand">VIEW SCREENSHOT ↗</span>
            </button>
          </div>
        </div>
      </section>

      <section id="work" className="v3-section">
        <div className="v3-shell">
          <Heading
            n="03"
            eyebrow="SELECTED ENGINEERING"
            title="Built for the real world."
            description="Products, internal platforms and engineering work. Project details retain their original descriptions where independent verification is pending."
          />
          <div className="v3-projects">
            {projects
              .filter((p) => !p.title.toLowerCase().includes("quality360"))
              .map((p, i) => (
                <motion.article {...reveal} key={p.title} className="v3-project">
                  <button
                    type="button"
                    className="v3-project-img"
                    onClick={() => setActive(p.title)}
                    aria-label={"Expand " + p.title}
                  >
                    {p.image && (
                      <Image
                        src={p.image}
                        alt={p.title + " preview"}
                        fill
                        sizes="(max-width: 700px) 90vw, 480px"
                        className="v3-screenshot"
                      />
                    )}
                    <span>EXPLORE ↗</span>
                  </button>
                  <div className="v3-project-content">
                    <span className="v3-eyebrow">PROJECT / 0{i + 1}</span>
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    <div className="v3-tags">
                      {p.tags.slice(0, 5).map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <div className="v3-project-bottom">
                      <strong>{p.metric}</strong>
                      {p.githubUrl && (
                        <a href={p.githubUrl} target="_blank" rel="noreferrer">
                          GitHub ↗
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
          </div>
        </div>
      </section>

      <section className="v3-section v3-operations">
        <div className="v3-shell">
          <Heading
            n="04"
            eyebrow="OPERATIONAL TRANSFORMATION"
            title="Less manual. More meaningful."
            description="Additional initiatives across Service Desk, learning and fault management."
          />
          <div className="v3-op-grid">
            {operations.map((x, i) => (
              <motion.article {...reveal} key={x.title} className="v3-op">
                <span className="v3-eyebrow">
                  {String(i + 1).padStart(2, "0")} / {x.type}
                </span>
                <h3>{x.title}</h3>
                <p>{x.description}</p>
                <div>
                  <strong>{x.metric}</strong>
                  <span>{x.note}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="v3-section">
        <div className="v3-shell">
          <Heading
            n="05"
            eyebrow="IN PROGRESS"
            title="The next frontier."
            description="Exploratory work, deliberately separated from delivered outcomes."
          />
          <div className="v3-future">
            {future.map((x) => (
              <motion.div {...reveal} key={x.name} className="v3-future-row">
                <h3>{x.name}</h3>
                <p>{x.detail}</p>
                <span>{x.state}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="v3-section v3-about">
        <div className="v3-shell">
          <Heading n="06" eyebrow="THE PERSON BEHIND THE CODE" title="A builder's journey." />
          <div className="v3-about-grid">
            <div>
              <h3>Work &amp; experience</h3>
              {experience.map((x) => (
                <div className="v3-timeline" key={x.role}>
                  <span>{x.time}</span>
                  <h4>{x.role}</h4>
                  <p>{x.org}</p>
                </div>
              ))}
              <h3 className="v3-subhead">Education</h3>
              {education.map((x) => (
                <div className="v3-timeline" key={x.school}>
                  <span>{x.meta}</span>
                  <h4>{x.school}</h4>
                  <p>{x.detail}</p>
                </div>
              ))}
            </div>
            <div>
              <h3>Recognition &amp; research</h3>
              {achievements.slice(0, 5).map((x) => (
                <p className="v3-achievement" key={x}>
                  ✦ {x}
                </p>
              ))}
              {publications.map((x) => (
                <div className="v3-publication" key={x.title}>
                  <span className="v3-eyebrow">PUBLICATION / {x.date}</span>
                  <h4>{x.title}</h4>
                  <p>{x.publisher}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="v3-section v3-stack">
        <div className="v3-shell">
          <Heading n="07" eyebrow="TOOLKIT" title="The tools behind the work." />
          <div className="v3-stack-grid">
            {Object.entries(skills).map(([category, items]) => (
              <div className="v3-stack-group" key={category}>
                <h3>{category}</h3>
                <div className="v3-tags">
                  {items.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="v3-section v3-personal">
        <div className="v3-shell">
          <Heading n="08" eyebrow="BEYOND THE WORK" title="What keeps me curious." />
          <InterestsSection />
          <div className="v3-inspiration">
            <h3>Principles &amp; inspiration</h3>
            <InspirationShowcase />
          </div>
        </div>
      </section>

      <section id="contact" className="v3-contact">
        <div className="v3-shell">
          <span className="v3-eyebrow">09 / LET&apos;S TALK</span>
          <h2>
            Have a system
            <br />
            worth <em>building?</em>
          </h2>
          <p>Open to software engineering, platform ownership and automation opportunities.</p>
          <div className="v3-contact-actions">
            <a className="v3-button primary" href={"mailto:" + personalInfo.email}>
              Start a conversation ↗
            </a>
            <a
              className="v3-button secondary"
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              className="v3-button secondary"
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
          <footer>
            <span>© {new Date().getFullYear()} ARSHPREET SINGH</span>
            <span>BUILT WITH PURPOSE · GURUGRAM, INDIA</span>
            <a href="#top">BACK TO TOP ↑</a>
          </footer>
        </div>
      </section>

      {active && (
        <div
          className="v3-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Project preview"
          onClick={() => setActive(null)}
        >
          <div className="v3-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setActive(null)}>
              CLOSE ✕
            </button>
            <h3>{active}</h3>
            <div>
              {(() => {
                const p = projects.find((x) => x.title === active);
                const image = p?.image || "/projects/quality360.png";
                return (
                  <Image
                    src={image}
                    alt={active + " full preview"}
                    fill
                    sizes="90vw"
                    className="v3-screenshot"
                  />
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
