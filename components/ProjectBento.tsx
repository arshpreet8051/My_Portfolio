"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx } from "clsx";
import { projects, type Project } from "@/lib/data";
import { useTilt } from "@/components/ui/useTilt";

function ProjectCard({
  project,
  onOpenPreview
}: {
  project: Project;
  onOpenPreview: (project: Project) => void;
}) {
  const { ref, onMouseMove, onMouseLeave } = useTilt(4);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className={clsx(
        "group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-line glass transition-all duration-300 hover:border-line-soft hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)]",
        project.size === "lg" && "lg:col-span-2",
        project.size === "md" && "lg:col-span-1",
        project.size === "sm" && "lg:col-span-1"
      )}
    >
      <div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className="flex h-full flex-col justify-between p-6 sm:p-7 transition-transform duration-300 ease-out will-change-transform"
      >
        <div>
          {/* Framed UI Preview Area (Proper aspect ratio & crisp contain, preventing overzoom) */}
          <div
            onClick={() => onOpenPreview(project)}
            title="Click to view full preview"
            className="group/frame relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-xl border border-line-soft bg-surface-2/90 flex flex-col cursor-pointer"
          >
            {/* Mockup Top Browser Bar */}
            <div className="flex items-center justify-between border-b border-line bg-surface/90 px-3 py-1.5 backdrop-blur-sm z-10 shrink-0">
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-500/70 inline-block" />
                <span className="h-2 w-2 rounded-full bg-amber-500/70 inline-block" />
                <span className="h-2 w-2 rounded-full bg-emerald-500/70 inline-block" />
              </div>
              <span className="font-mono text-[9px] text-muted-2 truncate max-w-[160px]">
                arshpreet.me/projects/{project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
              </span>
              <span className="font-mono text-[9px] text-accent-2 opacity-0 group-hover/frame:opacity-100 transition-opacity">
                ⤢ Expand
              </span>
            </div>

            {/* Crisp Screenshot Frame */}
            <div className="relative flex-1 w-full h-full p-2 bg-gradient-to-b from-surface-2 to-bg flex items-center justify-center overflow-hidden">
              {project.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="max-h-full max-w-full object-contain rounded-md filter drop-shadow-md transition-transform duration-300 group-hover/frame:scale-[1.03]"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-accent-gradient opacity-20" />
              )}
            </div>

            <div className="pointer-events-none absolute inset-0 rounded-xl opacity-0 shadow-[0_0_40px_rgba(201,167,109,0.22)] transition-opacity duration-300 group-hover/frame:opacity-100" />
          </div>

          {/* Title & Key Metric */}
          <div className="mb-2 flex items-start justify-between gap-3">
            <h3 className="text-lg font-bold tracking-tight text-ink group-hover:text-white">
              {project.title}
            </h3>
            <span className="whitespace-nowrap rounded-md border border-accent/30 bg-accent/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-accent-2">
              {project.metric}
            </span>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm leading-relaxed text-muted">
            {project.description}
          </p>

          {/* Tech Stack Tags */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-line bg-surface-2 px-2.5 py-1 font-mono text-[10px] text-muted transition-colors group-hover:border-line-soft"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Links */}
        <div className="mt-6 flex flex-wrap items-center gap-2 pt-4 border-t border-line">
          <button
            onClick={() => onOpenPreview(project)}
            className="rounded-lg bg-surface-2 border border-line px-3 py-1.5 font-mono text-[11px] font-medium text-ink transition-colors hover:border-accent/50 hover:text-white"
          >
            Preview UI ⤢
          </button>
          <a
            href="#terminal"
            className="rounded-lg bg-accent px-3 py-1.5 font-mono text-[11px] font-semibold text-[#111] transition-transform hover:scale-105 hover:bg-accent-2"
          >
            Inspect in CLI &gt;_
          </a>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-line px-3 py-1.5 font-mono text-[11px] text-muted hover:text-ink hover:border-white/40 transition-colors"
            >
              GitHub ↗
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectBento() {
  const [activePreview, setActivePreview] = useState<Project | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard
            key={p.title}
            project={p}
            onOpenPreview={(proj) => setActivePreview(proj)}
          />
        ))}
      </div>

      {/* Lightbox / Expanded Project Preview Modal */}
      <AnimatePresence>
        {activePreview && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePreview(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-line bg-surface p-5 sm:p-7 shadow-2xl z-10 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-line pb-4 mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {activePreview.title}
                  </h3>
                  <p className="font-mono text-xs text-accent-2 mt-0.5">
                    {activePreview.metric}
                  </p>
                </div>
                <button
                  onClick={() => setActivePreview(null)}
                  className="rounded-lg border border-line bg-surface-2 px-3 py-1.5 font-mono text-xs text-muted hover:text-white"
                >
                  ✕ Close (ESC)
                </button>
              </div>

              {/* Full Crisp Unzoomed Preview Image */}
              <div className="relative flex-1 min-h-[280px] max-h-[500px] overflow-hidden rounded-xl border border-line-soft bg-black/50 p-2 flex items-center justify-center">
                {activePreview.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={activePreview.image}
                    alt={`${activePreview.title} full preview`}
                    className="max-h-full max-w-full object-contain rounded-lg shadow-2xl"
                  />
                )}
              </div>

              {/* Description & Tags */}
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-3 border-t border-line">
                <p className="text-xs text-muted max-w-xl leading-relaxed">
                  {activePreview.description}
                </p>
                {activePreview.githubUrl && (
                  <a
                    href={activePreview.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 rounded-lg bg-white px-4 py-2 font-mono text-xs font-semibold text-bg hover:scale-105 transition-transform"
                  >
                    View on GitHub ↗
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
