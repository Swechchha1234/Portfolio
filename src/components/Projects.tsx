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
    <section id="projects" className="relative bg-cream py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:pr-56">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
              04 · Featured Projects
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-charcoal sm:text-5xl">
              Selected work &amp; client builds.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-charcoal-muted">
              Click any project to open an interactive side preview drawer —
              you&apos;ll never lose your place on the page.
            </p>
          </div>
        </div>

        {/* Filter pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? "bg-terracotta text-cream shadow-sm"
                    : "border border-charcoal/12 bg-ivory text-charcoal-soft hover:border-terracotta/40 hover:text-charcoal"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {visible.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              onClick={() => onSelectProject(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              role="button"
              tabIndex={0}
              className={`group flex cursor-pointer flex-col overflow-hidden rounded-[2rem] border border-charcoal/10 bg-ivory/70 shadow-[0_18px_46px_-26px_rgba(52,43,41,0.18)] transition-all duration-300 hover:-translate-y-1.5 hover:border-terracotta/45 hover:shadow-[0_28px_58px_-28px_rgba(183,101,77,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${
                idx === 0 && filter === "All" ? "md:col-span-2 md:grid md:grid-cols-12" : ""
              }`}
            >
              {/* Visual mockup surface */}
              <div
                className={`relative overflow-hidden ${
                  idx === 0 && filter === "All"
                    ? "h-64 md:col-span-7 md:h-auto md:min-h-[320px]"
                    : "h-56 sm:h-60"
                }`}
              >
                <ProjectVisual project={project} />
                <span className="absolute left-4 top-4 rounded-full bg-cream/92 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-charcoal shadow-sm backdrop-blur">
                  {project.index} · {project.category}
                </span>
                <span
                  className={`absolute right-4 top-4 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold shadow-sm backdrop-blur ${
                    project.status === "In Progress"
                      ? "bg-amber/90 text-charcoal"
                      : "bg-charcoal/88 text-cream"
                  }`}
                >
                  {project.status}
                </span>
              </div>

              {/* Metadata body */}
              <div
                className={`flex flex-1 flex-col justify-between p-6 ${
                  idx === 0 && filter === "All" ? "md:col-span-5 md:p-8" : ""
                }`}
              >
                <div>
                  <p className="font-mono text-[11px] font-medium text-terracotta">
                    {project.affiliation}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-semibold leading-snug text-charcoal transition-colors group-hover:text-terracotta">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal-soft">
                    {project.shortDescription}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-charcoal/10 bg-cream px-2.5 py-1 font-mono text-[10px] font-medium text-charcoal-soft"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-charcoal/8 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta">
                    View Project
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-xs font-medium text-charcoal-muted transition-colors hover:text-charcoal"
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

        {/* Additional freelance note */}
        <div className="mt-8 flex flex-col gap-4 rounded-3xl border border-charcoal/10 bg-charcoal p-6 text-cream sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-terracotta text-cream">
              <Layers className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-serif text-xl font-semibold">
                {EXTRA_FREELANCE_NOTE.count}
              </h3>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-cream/75 sm:text-sm">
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
            className="shrink-0 rounded-full bg-peach px-5 py-2.5 text-xs font-semibold text-charcoal transition-transform hover:-translate-y-0.5 hover:bg-cream"
          >
            Ask About These →
          </button>
        </div>
      </div>
    </section>
  );
}
