"use client";

import type { ProjectItem } from "@/data/projects";

interface ProjectVisualProps {
  project: ProjectItem;
}

export function ProjectVisual({ project }: ProjectVisualProps) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0b100d] p-8">
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyber-yellow/20 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-cyber-green/20 blur-3xl" />

      <div className="relative z-10 flex items-center justify-between text-xs font-bold uppercase tracking-[0.16em] text-ink-secondary">
        <span>{project.index} · {project.category}</span>
        <span className="text-cyber-yellow">{project.status}</span>
      </div>

      <div className="relative z-10">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyber-green">
          {project.affiliation}
        </p>
        <h4 className="mt-2 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
          {project.title}
        </h4>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-secondary">
          {project.technologies.join(" · ")}
        </p>
      </div>
    </div>
  );
}
