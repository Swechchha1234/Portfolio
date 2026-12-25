"use client";

import type { ProjectItem } from "@/data/projects";

interface ProjectVisualProps {
  project: ProjectItem;
}

export function ProjectVisual({ project }: ProjectVisualProps) {
  const accent =
    project.visualType === "axipays" || project.visualType === "loveya"
      ? { primary: "#FF2E43", secondary: "#3B82F6", glow: "rgba(255,46,67,0.28)" }
      : project.visualType === "centpays" || project.visualType === "getfitmantra"
        ? { primary: "#00E59B", secondary: "#3B82F6", glow: "rgba(0,229,155,0.25)" }
        : { primary: "#3B82F6", secondary: "#FF2E43", glow: "rgba(59,130,246,0.28)" };

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#08080a] p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full blur-3xl"
        style={{ background: accent.glow }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-12 h-56 w-56 rounded-full blur-3xl opacity-50"
        style={{ background: accent.secondary }}
      />

      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
        <span>{project.index} // {project.category}</span>
        <span style={{ color: accent.primary }}>{project.status}</span>
      </div>

      <div className="relative z-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em]" style={{ color: accent.secondary }}>
          {project.affiliation}
        </p>
        <h4 className="mt-2 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
          {project.title}
        </h4>
        <p className="mt-3 max-w-md text-xs leading-relaxed text-white/65">
          {project.technologies.join("  ·  ")}
        </p>
      </div>
    </div>
  );
}
