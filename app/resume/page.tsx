"use client";

import Link from "next/link";
import {
  personalInfo,
  experience,
  projects,
  skills,
  education,
  achievements,
  publications
} from "@/lib/data";

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-neutral-950 px-4 py-8 text-neutral-200 font-sans">
      <div className="mx-auto max-w-3xl">
        {/* Actions bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur print:hidden shadow-lg">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
          >
            ← Return to Portfolio
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-1.5 font-mono text-xs font-semibold text-white transition-transform hover:scale-105 hover:bg-indigo-500 shadow-md"
            >
              <span>📄</span> Google Drive PDF ↗
            </a>
            <a
              href="/api/resume"
              target="_blank"
              className="rounded-lg border border-white/10 px-3 py-1.5 font-mono text-xs text-neutral-300 hover:border-white/30 transition-colors"
            >
              Raw JSON API ↗
            </a>
            <button
              onClick={() => window.print()}
              className="flex items-center gap-2 rounded-lg bg-white px-4 py-1.5 font-mono text-xs font-medium text-black transition-transform hover:scale-105 cursor-pointer"
            >
              <span>🖨️</span> Print / Save
            </button>
          </div>
        </div>

        {/* Resume paper container */}
        <article className="rounded-2xl border border-white/10 bg-white p-8 text-neutral-900 shadow-2xl print:border-none print:p-0 print:shadow-none sm:p-12">
          {/* Header */}
          <header className="border-b-2 border-neutral-900 pb-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900">
                {personalInfo.name}
              </h1>
              <span className="font-mono text-xs font-semibold text-neutral-600">
                {personalInfo.location}
              </span>
            </div>
            <p className="mt-1 text-sm font-semibold text-neutral-700">
              {personalInfo.title} · {personalInfo.company}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-neutral-600">
              <a href={`mailto:${personalInfo.email}`} className="hover:underline">
                {personalInfo.email}
              </a>
              <span>·</span>
              <span>{personalInfo.phone}</span>
              <span>·</span>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-indigo-700 hover:underline"
              >
                LinkedIn
              </a>
              <span>·</span>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="text-indigo-700 hover:underline"
              >
                GitHub
              </a>
              <span>·</span>
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="text-indigo-700 font-bold hover:underline"
              >
                Google Drive PDF ↗
              </a>
            </div>
          </header>

          {/* Summary */}
          <section className="mt-6">
            <h2 className="border-b border-neutral-200 pb-1 text-xs font-bold uppercase tracking-widest text-neutral-900">
              Professional Summary
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-neutral-700">
              {personalInfo.heroSubtitle}
            </p>
          </section>

          {/* Work Experience */}
          <section className="mt-6">
            <h2 className="border-b border-neutral-200 pb-1 text-xs font-bold uppercase tracking-widest text-neutral-900">
              Work Experience
            </h2>
            <div className="mt-3 space-y-4">
              {experience.map((exp, i) => (
                <div key={i}>
                  <div className="flex flex-wrap items-baseline justify-between text-xs">
                    <div>
                      <span className="font-bold text-neutral-900">{exp.role}</span>
                      <span className="text-neutral-500"> — </span>
                      <span className="font-semibold text-neutral-700">{exp.org}</span>
                    </div>
                    <span className="font-mono text-[11px] text-neutral-500">{exp.time}</span>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-neutral-700">
                    {exp.bullets.map((bullet, j) => (
                      <li key={j}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Engineering Projects */}
          <section className="mt-6">
            <h2 className="border-b border-neutral-200 pb-1 text-xs font-bold uppercase tracking-widest text-neutral-900">
              Projects
            </h2>
            <div className="mt-3 space-y-3">
              {projects.map((p, i) => (
                <div key={i}>
                  <div className="flex flex-wrap items-baseline justify-between text-xs">
                    <div>
                      <span className="font-bold text-neutral-900">{p.title}</span>
                      <span className="ml-1 text-[11px] text-neutral-500">
                        [{p.tags.slice(0, 4).join(", ")}]
                      </span>
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-indigo-700">
                      {p.metric}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-700">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Publications */}
          <section className="mt-6">
            <h2 className="border-b border-neutral-200 pb-1 text-xs font-bold uppercase tracking-widest text-neutral-900">
              Publications
            </h2>
            <div className="mt-2 space-y-2 text-xs">
              {publications.map((pub, i) => (
                <div key={i}>
                  <div className="flex flex-wrap items-baseline justify-between">
                    <span className="font-bold text-neutral-900">{pub.title}</span>
                    <span className="font-mono text-[11px] text-neutral-500">{pub.date}</span>
                  </div>
                  <p className="font-mono text-[11px] font-semibold text-indigo-700 mt-0.5">
                    {pub.publisher} · {pub.metrics}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-700">
                    {pub.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section className="mt-6">
            <h2 className="border-b border-neutral-200 pb-1 text-xs font-bold uppercase tracking-widest text-neutral-900">
              Skills &amp; Technologies
            </h2>
            <div className="mt-2.5 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
              {Object.entries(skills).map(([group, items]) => (
                <div key={group}>
                  <span className="font-bold text-neutral-900">{group}: </span>
                  <span className="text-neutral-700">{items.join(", ")}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Education & Achievements */}
          <section className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h2 className="border-b border-neutral-200 pb-1 text-xs font-bold uppercase tracking-widest text-neutral-900">
                Education
              </h2>
              <div className="mt-2 space-y-2 text-xs">
                {education.map((edu, i) => (
                  <div key={i}>
                    <p className="font-bold text-neutral-900">{edu.school}</p>
                    <p className="text-neutral-600">{edu.meta}</p>
                    <p className="font-semibold text-indigo-700">{edu.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="border-b border-neutral-200 pb-1 text-xs font-bold uppercase tracking-widest text-neutral-900">
                Honors &amp; Achievements
              </h2>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-neutral-700">
                {achievements.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
