"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import { EXTRA_FREELANCE_NOTE, PROJECTS, type ProjectItem } from "@/data/projects";
import { ProjectVisual } from "@/components/ProjectVisual";

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTERS = ["All", "Fintech", "Marketing & CMS", "SaaS", "Freelance E-commerce"] as const;

export function Projects({ onSelectProject }: ProjectsProps) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const visible =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative bg-bg py-24 sm:py-32">
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:pr-60">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ember-bright">
              04 // Selected Work
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-cream sm:text-5xl">
              Featured projects.
            </h2>
            <p className="mt-3 max-w-lg text-sm text-text-muted">
              Select any project to inspect details, architecture, and live
              previews inside the side drawer — without losing your place.
            </p>
          </div>
        </div>

        {/* Filter bar */}
        <div className="mt-8 flex flex-wrap gap-2">
          {FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-lg px-3.5 py-2 font-mono text-[11px] font-medium tracking-wide transition-all ${
                  active
                    ? "bg-ember text-white"
                    : "border border-white/10 bg-surface text-text-secondary hover:border-white/25 hover:text-cream"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Showcase Grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {visible.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              onClick={() => onSelectProject(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              role="button"
              tabIndex={0}
              className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-ember/45 hover:shadow-[0_24px_60px_-24px_rgba(226,91,56,0.25)] focus:outline-none focus-visible:ring-2 focus-visible:ring-ember ${
                idx === 0 && filter === "All" ? "md:col-span-2 md:grid md:grid-cols-12" : ""
              }`}
            >
              <div
                className={`relative overflow-hidden border-b border-white/[0.06] ${
                  idx === 0 && filter === "All"
                    ? "h-64 md:col-span-7 md:h-auto md:min-h-[320px] md:border-b-0 md:border-r"
                    : "h-56 sm:h-60"
                }`}
              >
                <ProjectVisual project={project} />
                <span className="absolute left-4 top-4 rounded border border-white/15 bg-black/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-cream backdrop-blur">
                  {project.index} · {project.category}
                </span>
                <span
                  className={`absolute right-4 top-4 rounded px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider backdrop-blur ${
                    project.status === "In Progress"
                      ? "border border-ember/40 bg-ember/20 text-ember-bright"
                      : "border border-white/15 bg-black/75 text-text-secondary"
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <div
                className={`flex flex-1 flex-col justify-between p-6 ${
                  idx === 0 && filter === "All" ? "md:col-span-5 md:p-8" : ""
                }`}
              >
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ember-bright">
                    {project.affiliation}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-cream transition-colors group-hover:text-ember-bright">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                    {project.shortDescription}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 font-mono text-[10px] text-text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-ember-bright">
                    View Case Study
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-text-muted transition-colors hover:text-cream"
                    >
                      Live
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Additional freelance builds */}
        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-surface-elevated p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ember/35 bg-ember/12 text-ember-bright">
              <Layers className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-cream">
                {EXTRA_FREELANCE_NOTE.count}
              </h3>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-text-muted sm:text-sm">
                {EXTRA_FREELANCE_NOTE.summary}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="shrink-0 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-medium text-cream transition-colors hover:border-ember/60 hover:text-ember-bright"
          >
            Request Examples →
          </button>
        </div>
      </div>
    </section>
  );
}
