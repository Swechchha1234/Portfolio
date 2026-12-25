"use client";

import type { ProjectItem } from "@/data/projects";

interface ProjectVisualProps {
  project: ProjectItem;
}

export function ProjectVisual({ project }: ProjectVisualProps) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0c0c0e] p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#d94a38]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-[#8fa8c8]/15 blur-3xl"
      />

      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
        <span>{project.index} // {project.category}</span>
        <span className="text-accent">{project.status}</span>
      </div>

      <div className="relative z-10">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-steel">
          {project.affiliation}
        </p>
        <h4 className="mt-2 font-display text-3xl font-medium leading-tight text-ink sm:text-4xl">
          {project.title}
        </h4>
        <p className="mt-3 max-w-md text-xs leading-relaxed text-ink-secondary">
          {project.technologies.join("  ·  ")}
        </p>
      </div>
    </div>
  );
}
