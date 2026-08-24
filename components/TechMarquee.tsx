"use client";

import { useState } from "react";

interface TechItem {
  name: string;
  slug: string;
  color: string;
  category: string;
}

const detailedTechs: TechItem[] = [
  { name: "Python", slug: "python", color: "3776AB", category: "Automation" },
  { name: "TypeScript", slug: "typescript", color: "3178C6", category: "Full-Stack" },
  { name: "React", slug: "react", color: "61DAFB", category: "Frontend" },
  { name: "Next.js", slug: "nextdotjs", color: "FFFFFF", category: "Framework" },
  { name: "Node.js", slug: "nodedotjs", color: "5FA04E", category: "Backend" },
  { name: "FastAPI", slug: "fastapi", color: "009688", category: "High-Throughput" },
  { name: "PostgreSQL", slug: "postgresql", color: "4169E1", category: "Database" },
  { name: "Redis", slug: "redis", color: "FF4438", category: "Cache & PubSub" },
  { name: "Docker", slug: "docker", color: "2496ED", category: "Containers" },
  { name: "Tailwind CSS", slug: "tailwindcss", color: "06B6D4", category: "Design System" },
  { name: "GraphQL", slug: "graphql", color: "E10098", category: "API" },
  { name: "Linux", slug: "linux", color: "FCC624", category: "Core OS" },
  { name: "AWS", slug: "amazonwebservices", color: "FF9900", category: "Cloud" },
  { name: "Git", slug: "git", color: "F05032", category: "Version Control" }
];

function LargeTechBadge({ tech }: { tech: TechItem }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className="group relative flex shrink-0 items-center gap-3.5 rounded-2xl border border-line bg-surface/90 px-6 py-3.5 shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-white/40 cursor-default"
      style={{
        boxShadow: `0 0 0 1px #${tech.color}15, 0 8px 24px -6px #${tech.color}25`
      }}
    >
      {/* Subtle ambient colored glow on hover */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-20 blur-lg"
        style={{ background: `#${tech.color}` }}
      />

      {/* Brand Icon (Colorful SimpleIcon) */}
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl p-1.5 transition-transform duration-300 group-hover:scale-110"
        style={{ background: `#${tech.color}18` }}
      >
        {!failed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`https://cdn.simpleicons.org/${tech.slug}/${tech.color}`}
            alt={tech.name}
            className="h-full w-full object-contain filter drop-shadow"
            onError={() => setFailed(true)}
          />
        ) : (
          <span className="font-mono text-xs font-bold" style={{ color: `#${tech.color}` }}>
            {tech.name[0]}
          </span>
        )}
      </div>

      {/* Tech Name & Category Pill */}
      <div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-sm sm:text-base font-bold text-white tracking-tight">
            {tech.name}
          </span>
          <span
            className="rounded-full px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider"
            style={{
              background: `#${tech.color}20`,
              color: `#${tech.color}`
            }}
          >
            {tech.category}
          </span>
        </div>
      </div>
    </div>
  );
}

export function TechMarquee() {
  const loop = [...detailedTechs, ...detailedTechs];

  return (
    <div className="relative w-full overflow-hidden py-6">
      {/* Edge gradient fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-28 bg-gradient-to-r from-bg via-bg/80 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-28 bg-gradient-to-l from-bg via-bg/80 to-transparent" />

      <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused] py-2">
        {loop.map((tech, i) => (
          <LargeTechBadge key={`${tech.slug}-${i}`} tech={tech} />
        ))}
      </div>
    </div>
  );
}

